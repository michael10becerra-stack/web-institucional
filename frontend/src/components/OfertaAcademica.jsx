export default function OfertaAcademica({ carreras }) {
  return (
    <section id="oferta" className="seccion gris">
      <h2 className="titulo">Oferta académica</h2>
      <div className="grid cuatro">
        {carreras.map((c) => (
          <article key={c.id} className="carrera">
            <img src={c.imagen} alt={c.nombre} />
            <div className="carrera-info">
              <h3>{c.nombre}</h3>
              <span className="etiqueta">{c.duracion}</span>
              <p>{c.descripcion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}