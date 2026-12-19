export default function Institucional({ datos }) {
  return (
    <section id="institucional" className="seccion">
      <h2 className="titulo">Nuestra institución</h2>
      <div className="grid dos">
        <article className="tarjeta">
          <h3>Misión</h3>
          <p>{datos.mision}</p>
        </article>
        <article className="tarjeta">
          <h3>Visión</h3>
          <p>{datos.vision}</p>
        </article>
      </div>

      <h3 className="subtitulo">Nuestra historia</h3>
      <ul className="linea-tiempo">
        {datos.historia.map((h) => (
          <li key={h.anio}>
            <span className="anio">{h.anio}</span>
            <p>{h.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}