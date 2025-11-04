<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\V1\AuthController;
use App\Http\Controllers\API\V1\ReportController;
use App\Http\Controllers\API\V1\FeedController;
use App\Http\Controllers\API\V1\AdvisoryController;
use App\Http\Controllers\API\V1\AnimalController;
use App\Http\Controllers\API\V1\AdminController;

Route::prefix('v1')->group(function () {
    // Public routes
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    
    Route::get('/map/reports', [ReportController::class, 'mapReports']);
    Route::get('/advisories', [AdvisoryController::class, 'index']);
    
    // Protected routes
    Route::middleware('auth:sanctum')->group(function () {
        // Auth
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/user', [AuthController::class, 'user']);
        Route::put('/profile', [AuthController::class, 'updateProfile']);
        
        // Animals
        Route::apiResource('animals', AnimalController::class);
        
        // Reports
        Route::apiResource('reports', ReportController::class);
        
        // Feeds (read-only for users)
        Route::get('/feeds', [FeedController::class, 'index']);
        
        // Admin routes
        Route::middleware('role:admin')->group(function () {
            Route::get('/admin/reports', [AdminController::class, 'reports']);
            Route::get('/admin/users', [AdminController::class, 'users']);
            Route::post('/admin/users', [AdminController::class, 'storeUser']);
            Route::put('/admin/users/{user}', [AdminController::class, 'updateUser']);
            Route::delete('/admin/users/{user}', [AdminController::class, 'deleteUser']);
            
            // Feeds management
            Route::apiResource('feeds', FeedController::class)->except(['index']);
            
            // Advisories management
            Route::apiResource('advisories', AdvisoryController::class)->except(['index']);
        });
    });
});

