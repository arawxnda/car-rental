<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_code')->unique();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('vehicle_id')->constrained()->cascadeOnDelete();
            $table->date('start_date');
            $table->date('end_date');
            $table->integer('days');
            $table->decimal('price_per_day', 12, 2);
            $table->decimal('total', 12, 2);
            $table->string('driver_option')->default('Self Drive');
            $table->string('pickup_location');
            $table->enum('status', ['Pending','Confirmed','Active','Completed','Cancelled'])->default('Pending');
            $table->enum('payment_status', ['Awaiting Payment','Paid','Refunded'])->default('Awaiting Payment');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
