<?php

use App\Http\Controllers\InstitucionController;
use Illuminate\Support\Facades\Route;

Route::get('/inicio', [InstitucionController::class, 'inicio']);
Route::get('/institucional', [InstitucionController::class, 'institucional']);
Route::get('/carreras', [InstitucionController::class, 'carreras']);
Route::get('/galeria', [InstitucionController::class, 'galeria']);
Route::get('/contacto', [InstitucionController::class, 'contacto']);