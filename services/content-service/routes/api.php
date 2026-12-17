<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\CourseController;
use App\Http\Controllers\Api\V1\LessonController;
use App\Http\Controllers\Api\V1\ProgressController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // Public auth endpoints
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);

    // Public content endpoints
    Route::get('/courses', [CourseController::class, 'index']);
    Route::get('/courses/{slug}/tree', [CourseController::class, 'tree']);
    Route::get('/lessons/{id}', [LessonController::class, 'show']);

    // Progress & gamification (merged into this service)
    // Rate-limit mencegah spam submit dari klien.
    Route::get('/progress/me', [ProgressController::class, 'me'])->middleware('throttle:120,1');
    Route::post('/progress/lessons/{lessonId}/complete', [ProgressController::class, 'completeLesson'])->middleware('throttle:60,1');
    Route::get('/leaderboard', [ProgressController::class, 'leaderboard']);

    // Protected auth endpoints
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
    });
});
