<?php

use App\Http\Controllers\EventController\EventController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});



/*
|--------------------------------------------------------------------------
| Event Routes (Public)
|--------------------------------------------------------------------------
*/

Route::get('/create',[EventController::class,'create'])
    ->name('event.create');
    
Route::post('/events', [EventController::class, 'store'])
    ->name('events.store');

// Sender
Route::get('/events/{slug}/preview', [EventController::class, 'preview'])
    ->name('events.preview');

// Receiver (public)
Route::get('/s/{slug}', [EventController::class, 'receiver'])
    ->name('events.receiver');


Route::get('/events/{slug}/created', [EventController::class, 'created'])
    ->name('events.created');


require __DIR__.'/settings.php';
