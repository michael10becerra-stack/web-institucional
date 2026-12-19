export default function Inicio({ datos }) {
  return (
    <section id="inicio" className="hero" style={{ backgroundImage: `linear-gradient(rgba(15,23,42,.65), rgba(15,23,42,.65)), url(${datos.imagen})` }}>
      <div className="hero-contenido">
        <h1>{datos.nombre}</h1>
        <h2>{datos.lema}</h2>
        <p>{datos.descripcion}</p>
        <a href="#oferta" className="boton">Conoce nuestras carreras</a>
      </div>
    </section>
  )
}