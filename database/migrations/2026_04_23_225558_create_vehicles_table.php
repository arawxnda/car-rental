<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('plate')->unique();
            $table->string('type');
            $table->string('color');
            $table->year('year');
            $table->integer('seats');
            $table->decimal('price_per_day', 12, 2);
            $table->string('transmission');
            $table->string('fuel');
            $table->enum('status', ['Available', 'Rented', 'Maintenance'])->default('Available');
            $table->json('features')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
