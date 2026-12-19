import { useState } from 'react'

const enlaces = [
  ['inicio', 'Inicio'],
  ['institucional', 'Institucional'],
  ['oferta', 'Oferta académica'],
  ['galeria', 'Galería'],
  ['contacto', 'Contacto'],
]

export default function Navbar({ nombre }) {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="navbar">
      <a href="#inicio" className="logo">{nombre}</a>
      <button className="burger" onClick={() => setAbierto(!abierto)} aria-label="Abrir menú">☰</button>
      <nav className={abierto ? 'menu abierto' : 'menu'}>
        {enlaces.map(([id, texto]) => (
          <a key={id} href={`#${id}`} onClick={() => setAbierto(false)}>{texto}</a>
        ))}
      </nav>
    </header>
  )
}