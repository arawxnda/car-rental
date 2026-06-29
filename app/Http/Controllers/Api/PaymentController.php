<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PaymentController extends Controller
{
    public function index()
    {
        return response()->json(Payment::with('booking')->latest()->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'method'     => 'required|string',
            'provider'   => 'nullable|string',
            'amount'     => 'required|numeric',
            'proof'      => 'nullable|file|image|max:5120',
        ]);

        $path = null;
        if ($request->hasFile('proof')) {
            $path = $request->file('proof')->store('proofs', 'public');
        }

        $payment = Payment::create([
            'booking_id' => $data['booking_id'],
            'method'     => $data['method'],
            'provider'   => $data['provider'] ?? null,
            'amount'     => $data['amount'],
            'proof_path' => $path,
            'status'     => 'pending',
        ]);

        Booking::find($data['booking_id'])->update(['payment_status' => 'Paid']);

        return response()->json($payment, 201);
    }

    public function show(Payment $payment)
    {
        return response()->json($payment->load('booking'));
    }

    public function update(Request $request, Payment $payment)
    {
        $request->validate(['status' => 'required|in:pending,verified,rejected']);
        $payment->update(['status' => $request->status]);
        return response()->json($payment);
    }

    public function destroy(Payment $payment)
    {
        $payment->delete();
        return response()->json(['message' => 'Payment deleted.']);
    }
}
