<?php

use Illuminate\Support\Facades\Route;

// Main portfolio page (all sections are rendered by React Router).
Route::get('/', function () {
    return view('welcome');
});

// SPA fallback: client-side detail routes are served the same Blade shell.
// Asset paths are excluded so missing images/files return a real 404 instead
// of an HTML document with a 200 status.
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '(?!assets/|build/|favicon\.ico|robots\.txt).*');

Route::fallback(function () {
    abort(404);
});
