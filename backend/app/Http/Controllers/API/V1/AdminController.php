<?php

namespace App\Http\Controllers\API\V1;

use App\Http\Controllers\Controller;
use App\Models\Report;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function reports(Request $request)
    {
        $reports = Report::with(['user', 'animal'])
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
                    'user' => [
                        'id' => $report->user->id,
                        'name' => $report->user->name,
                        'email' => $report->user->email,
                    ],
                    'animal' => $report->animal ? [
                        'id' => $report->animal->id,
                        'name' => $report->animal->name,
                        'species' => $report->animal->species,
                    ] : null,
                    'created_at' => $report->created_at,
                    'updated_at' => $report->updated_at,
                ];
            }),
        ]);
    }

    public function users(Request $request)
    {
        if (!$request->user()->hasRole('admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $users = User::with('roles')->latest()->get();

        return response()->json([
            'data' => $users,
        ]);
    }

    public function storeUser(Request $request)
    {
        if (!$request->user()->hasRole('admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'role' => 'required|in:user,admin',
            'agency' => 'nullable|string|max:255',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'phone' => $validated['phone'] ?? null,
            'address' => $validated['address'] ?? null,
            'agency' => $validated['agency'] ?? null,
        ]);

        $user->assignRole($validated['role']);

        return response()->json([
            'message' => 'User created successfully',
            'data' => $user->load('roles'),
        ], 201);
    }

    public function updateUser(Request $request, User $user)
    {
        if (!$request->user()->hasRole('admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $user->getKey(),
            'password' => 'nullable|string|min:8',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'role' => 'sometimes|required|in:user,admin',
            'agency' => 'nullable|string|max:255',
        ]);

        $updateData = collect($validated)
            ->except(['password', 'role'])
            ->filter()
            ->toArray();

        if (isset($validated['password'])) {
            $updateData['password'] = Hash::make($validated['password']);
        }

        $user->update($updateData);

        if (isset($validated['role'])) {
            $user->syncRoles([$validated['role']]);
        }

        return response()->json([
            'message' => 'User updated successfully',
            'data' => $user->load('roles'),
        ]);
    }

    public function deleteUser(Request $request, User $user)
    {
        if (!$request->user()->hasRole('admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        // Prevent deleting yourself
        if ($user->getKey() === $request->user()->getKey()) {
            return response()->json([
                'message' => 'You cannot delete your own account',
            ], 403);
        }

        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully',
        ]);
    }
}

