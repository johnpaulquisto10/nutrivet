<?php

namespace App\Http\Controllers\API\V1;

use App\Http\Controllers\Controller;
use App\Models\Animal;
use Illuminate\Http\Request;

class AnimalController extends Controller
{
    public function index(Request $request)
    {
        $animals = $request->user()->animals()->latest()->get();

        return response()->json([
            'data' => $animals,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'species' => 'required|string|max:255',
            'age' => 'nullable|integer|min:0',
            'weight' => 'nullable|numeric|min:0',
            'health_status' => 'required|in:Healthy,Sick,Under Treatment',
        ]);

        $animal = $request->user()->animals()->create($validated);

        return response()->json([
            'message' => 'Animal created successfully',
            'data' => $animal,
        ], 201);
    }

    public function show(Request $request, Animal $animal)
    {
        // Ensure the animal belongs to the authenticated user
        if ($animal->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json([
            'data' => $animal,
        ]);
    }

    public function update(Request $request, Animal $animal)
    {
        // Ensure the animal belongs to the authenticated user
        if ($animal->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'species' => 'sometimes|required|string|max:255',
            'age' => 'nullable|integer|min:0',
            'weight' => 'nullable|numeric|min:0',
            'health_status' => 'sometimes|required|in:Healthy,Sick,Under Treatment',
        ]);

        $animal->update($validated);

        return response()->json([
            'message' => 'Animal updated successfully',
            'data' => $animal,
        ]);
    }

    public function destroy(Request $request, Animal $animal)
    {
        // Ensure the animal belongs to the authenticated user
        if ($animal->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $animal->delete();

        return response()->json([
            'message' => 'Animal deleted successfully',
        ]);
    }
}

