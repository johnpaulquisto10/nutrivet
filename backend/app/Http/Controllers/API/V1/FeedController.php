<?php

namespace App\Http\Controllers\API\V1;

use App\Http\Controllers\Controller;
use App\Models\Feed;
use Illuminate\Http\Request;

class FeedController extends Controller
{
    public function index(Request $request)
    {
        $feeds = Feed::latest()->get();

        return response()->json([
            'data' => $feeds,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'protein' => 'nullable|numeric|min:0|max:100',
            'fat' => 'nullable|numeric|min:0|max:100',
            'fiber' => 'nullable|numeric|min:0|max:100',
            'moisture' => 'nullable|numeric|min:0|max:100',
            'description' => 'nullable|string',
            'applicable_species' => 'nullable|string|max:255',
        ]);

        $feed = Feed::create($validated);

        return response()->json([
            'message' => 'Feed created successfully',
            'data' => $feed,
        ], 201);
    }

    public function show(Feed $feed)
    {
        return response()->json([
            'data' => $feed,
        ]);
    }

    public function update(Request $request, Feed $feed)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|string|max:255',
            'protein' => 'nullable|numeric|min:0|max:100',
            'fat' => 'nullable|numeric|min:0|max:100',
            'fiber' => 'nullable|numeric|min:0|max:100',
            'moisture' => 'nullable|numeric|min:0|max:100',
            'description' => 'nullable|string',
            'applicable_species' => 'nullable|string|max:255',
        ]);

        $feed->update($validated);

        return response()->json([
            'message' => 'Feed updated successfully',
            'data' => $feed,
        ]);
    }

    public function destroy(Feed $feed)
    {
        $feed->delete();

        return response()->json([
            'message' => 'Feed deleted successfully',
        ]);
    }
}

