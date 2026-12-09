import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🎓 Eventos Universitarios UC
        </Link>
        <div className="navbar-nav ms-auto">
          <Link className="nav-link text-white" to="/">Gestión de Eventos</Link>
          <Link className="nav-link text-white" to="/participantes">Participantes e Inscripciones</Link>
        </div>
      </div>
    </nav>
  );
}
