export default function Contacto({ datos }) {
  return (
    <section id="contacto" className="seccion gris">
      <h2 className="titulo">Contacto</h2>
      <div className="grid cuatro">
        <article className="tarjeta centro"><h3>Dirección</h3><p>{datos.direccion}</p></article>
        <article className="tarjeta centro"><h3>Correo</h3><p>{datos.correo}</p></article>
        <article className="tarjeta centro"><h3>Teléfono</h3><p>{datos.telefono}</p></article>
        <article className="tarjeta centro"><h3>Horario</h3><p>{datos.horario}</p></article>
      </div>
    </section>
  )
}