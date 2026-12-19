<?php

namespace App\Services;

class InstitucionService
{
    public static function inicio(): array
    {
        return [
            'nombre'      => 'Instituto Superior Tecnológico Horizonte',
            'lema'        => 'Formamos profesionales para el futuro',
            'descripcion' => 'Somos una institución de educación superior comprometida con la excelencia académica, la innovación y el desarrollo de nuestra comunidad. Ofrecemos carreras técnicas y tecnológicas con enfoque práctico y vinculación con el sector productivo.',
            'imagen'      => 'https://picsum.photos/seed/campus/1600/800',
        ];
    }

    public static function institucional(): array
    {
        return [
            'mision' => 'Formar profesionales competentes, críticos y éticos, mediante una educación de calidad que responda a las necesidades del sector productivo y de la sociedad.',
            'vision' => 'Ser reconocidos en 2030 como una institución líder en educación tecnológica, por su innovación, calidad académica y compromiso social.',
            'historia' => [
                ['anio' => '2005', 'texto' => 'Fundación de la institución con dos carreras técnicas.'],
                ['anio' => '2012', 'texto' => 'Inauguración del nuevo campus y de los laboratorios de computación.'],
                ['anio' => '2018', 'texto' => 'Obtención de la acreditación de calidad educativa.'],
                ['anio' => '2024', 'texto' => 'Más de 3000 graduados y convenios con empresas nacionales.'],
            ],
        ];
    }

    public static function carreras(): array
    {
        return [
            ['id' => 1, 'nombre' => 'Desarrollo de Software', 'duracion' => '5 semestres', 'imagen' => 'https://picsum.photos/seed/software/600/400', 'descripcion' => 'Diseño y construcción de aplicaciones web y móviles con metodologías ágiles.'],
            ['id' => 2, 'nombre' => 'Redes y Telecomunicaciones', 'duracion' => '5 semestres', 'imagen' => 'https://picsum.photos/seed/redes/600/400', 'descripcion' => 'Instalación, configuración y seguridad de redes de datos empresariales.'],
            ['id' => 3, 'nombre' => 'Administración de Empresas', 'duracion' => '4 semestres', 'imagen' => 'https://picsum.photos/seed/admin/600/400', 'descripcion' => 'Gestión de recursos, finanzas y emprendimiento para organizaciones.'],
            ['id' => 4, 'nombre' => 'Diseño Gráfico', 'duracion' => '4 semestres', 'imagen' => 'https://picsum.photos/seed/diseno/600/400', 'descripcion' => 'Creación de identidad visual, publicidad y producción de contenido digital.'],
        ];
    }

    public static function galeria(): array
    {
        return [
            ['id' => 1, 'titulo' => 'Campus principal', 'imagen' => 'https://picsum.photos/seed/g1/800/600'],
            ['id' => 2, 'titulo' => 'Laboratorio de computación', 'imagen' => 'https://picsum.photos/seed/g2/800/600'],
            ['id' => 3, 'titulo' => 'Biblioteca', 'imagen' => 'https://picsum.photos/seed/g3/800/600'],
            ['id' => 4, 'titulo' => 'Graduación', 'imagen' => 'https://picsum.photos/seed/g4/800/600'],
            ['id' => 5, 'titulo' => 'Actividades deportivas', 'imagen' => 'https://picsum.photos/seed/g5/800/600'],
            ['id' => 6, 'titulo' => 'Feria de proyectos', 'imagen' => 'https://picsum.photos/seed/g6/800/600'],
        ];
    }

    public static function contacto(): array
    {
        return [
            'direccion' => 'Av. Principal y Calle Secundaria, Quito, Ecuador',
            'correo'    => 'contacto@institutohorizonte.edu.ec',
            'telefono'  => '+593 2 123 4567',
            'horario'   => 'Lunes a viernes, 08:00 a 18:00',
        ];
    }
}