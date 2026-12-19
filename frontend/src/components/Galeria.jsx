import { useState } from 'react'

export default function Galeria({ imagenes }) {
  const [seleccion, setSeleccion] = useState(null)

  return (
    <section id="galeria" className="seccion">
      <h2 className="titulo">Galería</h2>
      <div className="grid tres">
        {imagenes.map((img) => (
          <figure key={img.id} className="foto" onClick={() => setSeleccion(img)}>
            <img src={img.imagen} alt={img.titulo} />
            <figcaption>{img.titulo}</figcaption>
          </figure>
        ))}
      </div>

      {seleccion && (
        <div className="modal" onClick={() => setSeleccion(null)}>
          <img src={seleccion.imagen} alt={seleccion.titulo} />
          <p>{seleccion.titulo} (clic para cerrar)</p>
        </div>
      )}
    </section>
  )
}