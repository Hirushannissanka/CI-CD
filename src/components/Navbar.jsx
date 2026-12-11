export default function Navbar() {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="DevOps Learning Dashboard home">
        <span className="brand-mark" aria-hidden="true"><span /></span>
        <span>DevOps <strong>Learning Dashboard</strong></span>
      </a>
      <nav className="top-nav" aria-label="Main navigation">
        <a className="nav-link active" href="#paths-title">Dashboard</a>
        <a className="nav-link" href="#progress-title">My progress</a>
        <span className="avatar" aria-label="Your profile">Y</span>
      </nav>
    </header>
  );
}
