<?php

use App\Http\Controllers\api\v1\AppController;
use App\Http\Controllers\api\v1\AuthController;
use App\Http\Controllers\api\v1\CardController;
use App\Http\Controllers\api\v1\LogController;
use App\Http\Controllers\api\v1\PermissionController;
use App\Http\Controllers\api\v1\ProfileController;
use App\Http\Controllers\api\v1\RoleController;
use App\Http\Controllers\api\v1\UserController;
use Illuminate\Support\Facades\Route;

// Without token
Route::prefix('v1')->group(function () {
    // Login
    Route::post('/login', [AuthController::class, 'login']);

    // Register
    Route::post('/register', [AuthController::class, 'register']);

    // With valid tokens access)
    Route::middleware('auth:sanctum')->group(function () {
        // Logout
        Route::post('/logout', [AuthController::class, 'logout']);
        // Check token and secret
        Route::get('/check', [AuthController::class, 'check']);

        // MY USER
        // View
        Route::get('/me', [AuthController::class, 'me']);

        // MY SESSIONS
        // View
        Route::get('/sessions', [UserController::class, 'sessions']);
        // Delete
        Route::post('/sessions/{sessionId}/delete', [UserController::class, 'destroySession']);

        // Apps
        Route::apiResource('app', AppController::class);

        // Cards
        Route::apiResource('card', CardController::class);

        // Logs
        Route::apiResource('log', LogController::class);

        // Permissions
        Route::apiResource('permission', PermissionController::class);

        // Roles
        Route::apiResource('role', RoleController::class);

        // Users
        Route::apiResource('user', UserController::class);

        // Profiles CRUD
        Route::apiResource('profile', ProfileController::class);
    });
});
