import { useEffect, useState } from 'react'
import './App.css'
import {
  getInicio, getInstitucional, getCarreras, getGaleria, getContacto,
} from './services/api'
import Navbar from './components/Navbar'
import Inicio from './components/Inicio'
import Institucional from './components/Institucional'
import OfertaAcademica from './components/OfertaAcademica'
import Galeria from './components/Galeria'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

export default function App() {
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    Promise.all([getInicio(), getInstitucional(), getCarreras(), getGaleria(), getContacto()])
      .then(([inicio, institucional, carreras, galeria, contacto]) =>
        setDatos({ inicio, institucional, carreras, galeria, contacto }))
      .catch(() => setError(true))
  }, [])

  if (error) return <p className="estado">No se pudo conectar con el servidor Laravel. Verifica que php artisan serve este activo.</p>
  if (!datos) return <p className="estado">Cargando...</p>

  return (
    <>
      <Navbar nombre={datos.inicio.nombre} />
      <main>
        <Inicio datos={datos.inicio} />
        <Institucional datos={datos.institucional} />
        <OfertaAcademica carreras={datos.carreras} />
        <Galeria imagenes={datos.galeria} />
        <Contacto datos={datos.contacto} />
      </main>
      <Footer nombre={datos.inicio.nombre} />
    </>
  )
}