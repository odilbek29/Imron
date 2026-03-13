<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;

// Bosh sahifa
Route::get('/', function () {
    return view('index');
});

// Menu sahifasi
Route::get('/menu', function () {
    return view('menu');
});

// About sahifasi
Route::get('/about', function () {
    return view('about');
});

// Book sahifasi
Route::get('/book', function () {
    return view('book');
});