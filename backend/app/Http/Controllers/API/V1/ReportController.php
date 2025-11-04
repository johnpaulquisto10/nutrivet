<?php

namespace App\Http\Controllers\API\V1;

use App\Http\Controllers\Controller;
use App\Models\Report;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $reports = $request->user()->reports()
            ->with(['animal'])
            ->latest()
            ->get();

        return response()->json([
            'data' => $reports->map(function ($report) {
                return [
                    'id' => $report->id,
                    'disease_name' => $report->disease_name,
                    'description' => $report->description,
                    'photo' => $report->photo_url,
                    'latitude' => $report->latitude,
                    'longitude' => $report->longitude,
                    'status' => $report->status,
                    'animal' => $report->animal,
                    'created_at' => $report->created_at,
                    'updated_at' => $report->updated_at,
                ];
            }),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'animal_id' => 'required|exists:animals,id',
            'disease_name' => 'required|string|max:255',
            'description' => 'required|string',
            'photo' => 'nullable|image|max:2048',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
        ]);

        // Ensure the animal belongs to the user
        $animal = $request->user()->animals()->findOrFail($validated['animal_id']);

        $reportData = [
            'user_id' => $request->user()->id,
            'animal_id' => $validated['animal_id'],
            'disease_name' => $validated['disease_name'],
            'description' => $validated['description'],
            'latitude' => $validated['latitude'] ?? null,
            'longitude' => $validated['longitude'] ?? null,
            'status' => 'Pending',
        ];

        // Handle photo upload
        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('reports', 'public');
            $reportData['photo'] = $path;
        }

        $report = Report::create($reportData);
        $report->load(['animal']);

        return response()->json([
            'message' => 'Report created successfully',
            'data' => [
                'id' => $report->id,
                'disease_name' => $report->disease_name,
                'description' => $report->description,
                'photo' => $report->photo_url,
                'latitude' => $report->latitude,
                'longitude' => $report->longitude,
                'status' => $report->status,
                'animal' => $report->animal,
                'created_at' => $report->created_at,
            ],
        ], 201);
    }

    public function show(Request $request, Report $report)
    {
        // Ensure the report belongs to the authenticated user
        if ($report->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $report->load(['animal']);

        return response()->json([
            'data' => [
                'id' => $report->id,
                'disease_name' => $report->disease_name,
                'description' => $report->description,
                'photo' => $report->photo_url,
                'latitude' => $report->latitude,
                'longitude' => $report->longitude,
                'status' => $report->status,
                'animal' => $report->animal,
                'created_at' => $report->created_at,
            ],
        ]);
    }

    public function update(Request $request, Report $report)
    {
        // Users can only update their own reports, or admin can update any
        if ($report->user_id !== $request->user()->id && !$request->user()->hasRole('admin')) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'disease_name' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'status' => 'sometimes|required|in:Pending,Under Review,Resolved',
            'photo' => 'nullable|image|max:2048',
        ]);

        // Handle photo upload
        if ($request->hasFile('photo')) {
            // Delete old photo if exists
            if ($report->photo) {
                Storage::disk('public')->delete($report->photo);
            }
            $path = $request->file('photo')->store('reports', 'public');
            $validated['photo'] = $path;
        }

        $report->update($validated);
        $report->load(['animal']);

        return response()->json([
            'message' => 'Report updated successfully',
            'data' => [
                'id' => $report->id,
                'disease_name' => $report->disease_name,
                'description' => $report->description,
                'photo' => $report->photo_url,
                'status' => $report->status,
                'animal' => $report->animal,
            ],
        ]);
    }

    public function destroy(Request $request, Report $report)
    {
        // Ensure the report belongs to the authenticated user
        if ($report->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Delete photo if exists
        if ($report->photo) {
            Storage::disk('public')->delete($report->photo);
        }

        $report->delete();

        return response()->json([
            'message' => 'Report deleted successfully',
        ]);
    }

    public function mapReports(Request $request)
    {
        $reports = Report::with(['user', 'animal'])
            ->whereNotNull('latitude')
            ->whereNotNull('longitude')
            ->get();

        $features = $reports->map(function ($report) {
            return [
                'type' => 'Feature',
                'geometry' => [
                    'type' => 'Point',
                    'coordinates' => [(float) $report->longitude, (float) $report->latitude],
                ],
                'properties' => [
                    'id' => $report->id,
                    'disease' => $report->disease_name,
                    'status' => $report->status,
                    'reporter' => $report->user->name,
                    'animal' => $report->animal->name ?? 'Unknown',
                    'species' => $report->animal->species ?? 'Unknown',
                ],
            ];
        });

        return response()->json([
            'type' => 'FeatureCollection',
            'features' => $features,
        ]);
    }
}

