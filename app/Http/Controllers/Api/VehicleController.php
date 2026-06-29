<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vehicle;
use Illuminate\Http\Request;

class VehicleController extends Controller
{
    public function index(Request $request)
    {
        $query = Vehicle::query();

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }
        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        return response()->json($query->latest()->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'         => 'required|string',
            'plate'        => 'required|string|unique:vehicles,plate',
            'type'         => 'required|string',
            'color'        => 'required|string',
            'year'         => 'required|integer',
            'seats'        => 'required|integer',
            'price_per_day'=> 'required|numeric',
            'transmission' => 'required|string',
            'fuel'         => 'required|string',
            'status'       => 'sometimes|string',
            'features'     => 'nullable|array',
        ]);

        return response()->json(Vehicle::create($data), 201);
    }

    public function show(Vehicle $vehicle)
    {
        return response()->json($vehicle);
    }

    public function update(Request $request, Vehicle $vehicle)
    {
        $data = $request->validate([
            'name'         => 'sometimes|string',
            'plate'        => 'sometimes|string|unique:vehicles,plate,' . $vehicle->id,
            'type'         => 'sometimes|string',
            'color'        => 'sometimes|string',
            'year'         => 'sometimes|integer',
            'seats'        => 'sometimes|integer',
            'price_per_day'=> 'sometimes|numeric',
            'transmission' => 'sometimes|string',
            'fuel'         => 'sometimes|string',
            'status'       => 'sometimes|string',
            'features'     => 'nullable|array',
        ]);

        $vehicle->update($data);
        return response()->json($vehicle);
    }

    public function destroy(Vehicle $vehicle)
    {
        $vehicle->delete();
        return response()->json(['message' => 'Vehicle deleted.']);
    }
}
