function Header() {
  return (
    <header className="bg-primary text-white shadow-sm py-3 mb-4">
      <nav className="navbar navbar-expand-lg navbar-light container">
        <div className="container-fluid px-0">
          <a className="navbar-brand fw-bold text-dark d-flex align-items-center gap-2" href="#">
            <span className="badge bg-primary rounded-pill">✓</span>
            <span>TaskFlow</span>
          </a>
          <span className="navbar-text small text-muted">
            Mi Lista de Tareas
          </span>
        </div>
      </nav>
    </header>
  );
}

export default Header;