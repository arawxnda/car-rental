<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Users
        User::create(['name' => 'Admin',   'email' => 'admin@driverent.com', 'password' => Hash::make('admin123'), 'role' => 'admin',    'initials' => 'AD', 'phone' => '0811-0000-0001']);
        User::create(['name' => 'Staff',    'email' => 'staff@driverent.com',  'password' => Hash::make('staff123'), 'role' => 'staff',    'initials' => 'ST', 'phone' => '0811-0000-0002']);
        User::create(['name' => 'Dewi',     'email' => 'dewi@driverent.com',  'password' => Hash::make('dewi123'),  'role' => 'staff',    'initials' => 'DW', 'phone' => '0811-0000-0003']);
        User::create(['name' => 'Budi',     'email' => 'budi@email.com',      'password' => Hash::make('budi123'),  'role' => 'customer', 'initials' => 'BD', 'phone' => '0812-3456-7890']);
        User::create(['name' => 'Siti',     'email' => 'siti@email.com',      'password' => Hash::make('siti123'),  'role' => 'customer', 'initials' => 'ST', 'phone' => '0821-9876-5432']);

        // ── Vehicles
        $vehicles = [
            ['name' => 'Toyota Avanza',      'plate' => 'B 1234 AB', 'type' => 'MPV',      'color' => 'Black',  'year' => 2023, 'seats' => 7, 'price_per_day' => 350000, 'transmission' => 'Automatic', 'fuel' => 'Petrol',  'status' => 'Available',    'features' => ['AC','Bluetooth','USB Charger']],
            ['name' => 'Honda CR-V',         'plate' => 'D 5678 CD', 'type' => 'SUV',      'color' => 'White',  'year' => 2022, 'seats' => 5, 'price_per_day' => 600000, 'transmission' => 'Automatic', 'fuel' => 'Petrol',  'status' => 'Rented',       'features' => ['AC','Sunroof','Leather Seats','Bluetooth']],
            ['name' => 'Toyota Innova',      'plate' => 'B 9012 EF', 'type' => 'MPV',      'color' => 'Silver', 'year' => 2023, 'seats' => 7, 'price_per_day' => 500000, 'transmission' => 'Manual',    'fuel' => 'Diesel',  'status' => 'Available',    'features' => ['AC','Bluetooth','Rear Camera']],
            ['name' => 'Daihatsu Xenia',     'plate' => 'E 3456 GH', 'type' => 'MPV',      'color' => 'Red',    'year' => 2021, 'seats' => 7, 'price_per_day' => 300000, 'transmission' => 'Manual',    'fuel' => 'Petrol',  'status' => 'Maintenance',  'features' => ['AC','USB Charger']],
            ['name' => 'Mitsubishi Xpander', 'plate' => 'F 7890 IJ', 'type' => 'MPV',      'color' => 'Gray',   'year' => 2023, 'seats' => 7, 'price_per_day' => 450000, 'transmission' => 'Automatic', 'fuel' => 'Petrol',  'status' => 'Available',    'features' => ['AC','Bluetooth','Rear Camera','USB Charger']],
            ['name' => 'Honda Brio',         'plate' => 'G 1122 KL', 'type' => 'City Car', 'color' => 'Blue',   'year' => 2023, 'seats' => 4, 'price_per_day' => 220000, 'transmission' => 'Automatic', 'fuel' => 'Petrol',  'status' => 'Available',    'features' => ['AC','Bluetooth']],
            ['name' => 'Toyota Rush',        'plate' => 'H 3344 MN', 'type' => 'SUV',      'color' => 'White',  'year' => 2022, 'seats' => 7, 'price_per_day' => 520000, 'transmission' => 'Automatic', 'fuel' => 'Petrol',  'status' => 'Available',    'features' => ['AC','Bluetooth','Rear Camera']],
            ['name' => 'Suzuki Ertiga',      'plate' => 'B 5566 OP', 'type' => 'MPV',      'color' => 'Beige',  'year' => 2023, 'seats' => 7, 'price_per_day' => 380000, 'transmission' => 'Automatic', 'fuel' => 'Petrol',  'status' => 'Available',    'features' => ['AC','Bluetooth','USB Charger']],
        ];

        foreach ($vehicles as $v) {
            Vehicle::create($v);
        }
    }
}
