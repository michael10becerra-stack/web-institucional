<?php

namespace App\Http\Controllers;

use App\Services\InstitucionService;

class InstitucionController extends Controller
{
    public function inicio()        { return response()->json(InstitucionService::inicio()); }
    public function institucional() { return response()->json(InstitucionService::institucional()); }
    public function carreras()      { return response()->json(InstitucionService::carreras()); }
    public function galeria()       { return response()->json(InstitucionService::galeria()); }
    public function contacto()      { return response()->json(InstitucionService::contacto()); }
}