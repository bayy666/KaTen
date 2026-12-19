<?php

use App\Http\Controllers\DemoSessionController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('mobile-app');
})->name('storefront');

Route::post('/demo-login', [DemoSessionController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('demo.login');

Route::post('/demo-logout', [DemoSessionController::class, 'destroy'])
    ->name('demo.logout');
