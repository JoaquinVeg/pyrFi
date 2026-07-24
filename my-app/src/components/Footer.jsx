function Footer() {
  return (
    <footer className="bg-primary text-white shadow-sm py-3 mb-4">
      <div className="container text-center text-muted small">
        <p className="mb-0">
          TaskFlow App &copy; {new Date().getFullYear()} — Desarrollado con React & Bootstrap por Joaquín Vera.
        </p>
      </div>
    </footer>
  );
}

export default Footer;