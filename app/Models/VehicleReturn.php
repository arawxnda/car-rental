<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VehicleReturn extends Model
{
    protected $table = 'returns';

    protected $fillable = [
        'booking_id', 'returned_date', 'condition', 'fuel_level', 'fine', 'notes',
    ];

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }
}
