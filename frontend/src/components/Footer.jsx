export default function Footer({ nombre }) {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {nombre}. Todos los derechos reservados.</p>
    </footer>
  )
}