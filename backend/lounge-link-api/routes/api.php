<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\LoungeController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\MaintenanceRequestController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\AuthController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Authentication routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
});

// User routes
Route::apiResource('users', UserController::class);

// Lounge routes
Route::apiResource('lounges', LoungeController::class);

// Booking routes
Route::apiResource('bookings', BookingController::class);

// Feedback routes
Route::apiResource('feedback', FeedbackController::class);

// Maintenance Request routes
Route::apiResource('maintenance-requests', MaintenanceRequestController::class);

// Event routes
Route::apiResource('events', EventController::class);

// Menu routes
Route::apiResource('menus', MenuController::class);
