<?php

namespace App\Http\Controllers\API\V1;

use App\Http\Controllers\Controller;
use App\Models\Advisory;
use Illuminate\Http\Request;

class AdvisoryController extends Controller
{
    public function index(Request $request)
    {
        $advisories = Advisory::with('creator')
            ->latest()
            ->get();

        return response()->json([
            'data' => $advisories,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'type' => 'required|in:general,subsidy,alert',
        ]);

        $advisory = Advisory::create([
            'created_by' => $request->user()->id,
            'title' => $validated['title'],
            'content' => $validated['content'],
            'type' => $validated['type'],
        ]);

        $advisory->load('creator');

        return response()->json([
            'message' => 'Advisory created successfully',
            'data' => $advisory,
        ], 201);
    }

    public function show(Advisory $advisory)
    {
        $advisory->load('creator');

        return response()->json([
            'data' => $advisory,
        ]);
    }

    public function update(Request $request, Advisory $advisory)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
            'type' => 'sometimes|required|in:general,subsidy,alert',
        ]);

        $advisory->update($validated);
        $advisory->load('creator');

        return response()->json([
            'message' => 'Advisory updated successfully',
            'data' => $advisory,
        ]);
    }

    public function destroy(Advisory $advisory)
    {
        $advisory->delete();

        return response()->json([
            'message' => 'Advisory deleted successfully',
        ]);
    }
}

