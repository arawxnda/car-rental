<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vehicle extends Model
{
    protected $fillable = [
        'name', 'plate', 'type', 'color', 'year',
        'seats', 'price_per_day', 'transmission', 'fuel', 'status', 'features',
    ];

    protected $casts = [
        'features' => 'array',
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
