<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $fillable = [
        'booking_code', 'user_id', 'vehicle_id', 'start_date', 'end_date',
        'days', 'price_per_day', 'total', 'driver_option', 'pickup_location',
        'status', 'payment_status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function vehicle()
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function payment()
    {
        return $this->hasOne(Payment::class);
    }

    public function vehicleReturn()
    {
        return $this->hasOne(VehicleReturn::class);
    }
}
