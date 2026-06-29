<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\VehicleReturn;
use App\Models\Booking;
use App\Models\Vehicle;
use Illuminate\Http\Request;

class ReturnController extends Controller
{
    public function index()
    {
        return response()->json(VehicleReturn::with('booking.vehicle', 'booking.user')->latest()->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'booking_id'    => 'required|exists:bookings,id',
            'returned_date' => 'required|date',
            'condition'     => 'required|in:Good,Minor Damage,Major Damage',
            'fuel_level'    => 'required|string',
            'fine'          => 'nullable|numeric',
            'notes'         => 'nullable|string',
        ]);

        $return = VehicleReturn::create($data);

        // Update booking & vehicle status
        $booking = Booking::find($data['booking_id']);
        $booking->update(['status' => 'Completed']);
        Vehicle::find($booking->vehicle_id)->update(['status' => 'Available']);

        return response()->json($return->load('booking'), 201);
    }

    public function show(VehicleReturn $return)
    {
        return response()->json($return->load('booking.vehicle', 'booking.user'));
    }

    public function update(Request $request, VehicleReturn $return)
    {
        $return->update($request->only(['condition', 'fuel_level', 'fine', 'notes']));
        return response()->json($return);
    }

    public function destroy(VehicleReturn $return)
    {
        $return->delete();
        return response()->json(['message' => 'Return record deleted.']);
    }
}
