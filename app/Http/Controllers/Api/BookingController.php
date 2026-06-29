<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Vehicle;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $user  = $request->user();
        $query = Booking::with(['user', 'vehicle']);

        // Customers only see their own bookings
        if ($user->role === 'customer') {
            $query->where('user_id', $user->id);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        return response()->json($query->latest()->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'vehicle_id'      => 'required|exists:vehicles,id',
            'start_date'      => 'required|date',
            'end_date'        => 'required|date|after:start_date',
            'driver_option'   => 'sometimes|string',
            'pickup_location' => 'required|string',
        ]);

        $vehicle  = Vehicle::findOrFail($data['vehicle_id']);
        $days     = now()->parse($data['start_date'])->diffInDays($data['end_date']);
        $total    = $days * $vehicle->price_per_day;
        $code     = 'BK-' . date('Y') . str_pad(Booking::count() + 1, 4, '0', STR_PAD_LEFT);

        $booking = Booking::create([
            ...$data,
            'user_id'        => $request->user()->id,
            'booking_code'   => $code,
            'days'           => $days,
            'price_per_day'  => $vehicle->price_per_day,
            'total'          => $total,
            'status'         => 'Pending',
            'payment_status' => 'Awaiting Payment',
        ]);

        return response()->json($booking->load(['user', 'vehicle']), 201);
    }

    public function show(Booking $booking)
    {
        return response()->json($booking->load(['user', 'vehicle', 'payment', 'vehicleReturn']));
    }

    public function update(Request $request, Booking $booking)
    {
        $booking->update($request->only(['status', 'payment_status', 'driver_option', 'pickup_location']));
        return response()->json($booking);
    }

    public function updateStatus(Request $request, Booking $booking)
    {
        $request->validate(['status' => 'required|string']);
        $booking->update(['status' => $request->status]);
        return response()->json($booking);
    }

    public function destroy(Booking $booking)
    {
        $booking->update(['status' => 'Cancelled']);
        return response()->json(['message' => 'Booking cancelled.']);
    }
}
