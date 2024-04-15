import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import InferencePage from './pages/InferencePage';
import MetricsPage from './pages/MetricsPage';
import { useState } from 'react';

function NavBar() {
  const [open, setOpen] = useState(false);

  const nav = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '64px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    background: 'linear-gradient(90deg, #2e7d32, #66bb6a)',
    color: '#fff',
    zIndex: 1000,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  };

  const title = { fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.3px' };

  const links = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const linkBase = {
    padding: '8px 12px',
    borderRadius: '8px',
    textDecoration: 'none',
    color: '#fff',
    fontWeight: 600,
    transition: 'background 0.2s ease',
  };

  const active = { background: 'rgba(255,255,255,0.22)' };

  const burger = {
    display: 'none',
    width: 38,
    height: 38,
    borderRadius: 8,
    border: '1px solid rgba(255,255,255,0.35)',
    background: 'transparent',
    color: '#fff',
    fontSize: 22,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  };

  // mobile styles via inline + media query tag (below in JSX)
  const drawer = {
    position: 'fixed',
    top: 64,
    right: 0,
    width: '100%',
    maxWidth: 320,
    background: 'linear-gradient(180deg, #388e3c, #66bb6a)',
    boxShadow: '0 10px 24px rgba(0,0,0,0.2)',
    borderBottomLeftRadius: 16,
    padding: 12,
    display: open ? 'flex' : 'none',
    flexDirection: 'column',
    gap: 8,
    zIndex: 999,
  };

  return (
    <>
      <nav style={nav}>
        <h2 style={title}>🌿 Plant Classification</h2>

        {/* Desktop links */}
        <div className="nav-links" style={links}>
          <NavLink
            to="/"
            style={({ isActive }) => ({ ...linkBase, ...(isActive ? active : {}) })}
          >
            Inference
          </NavLink>
          <NavLink
            to="/metrics"
            style={({ isActive }) => ({ ...linkBase, ...(isActive ? active : {}) })}
          >
            Metrics
          </NavLink>

          {/* Burger (shown on small screens by CSS below) */}
          <button
            className="burger"
            aria-label="menu"
            onClick={() => setOpen((v) => !v)}
            style={burger}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className="drawer" style={drawer} onClick={() => setOpen(false)}>
        <NavLink
          to="/"
          style={({ isActive }) => ({ ...linkBase, ...(isActive ? active : {}) })}
        >
          Inference
        </NavLink>
        <NavLink
          to="/metrics"
          style={({ isActive }) => ({ ...linkBase, ...(isActive ? active : {}) })}
        >
          Metrics
        </NavLink>
      </div>

      {/* minimal CSS to toggle desktop/mobile without external file */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links a { display: none; }
          .nav-links .burger { display: inline-flex; }
        }
      `}</style>
    </>
  );
}

function App() {
  const shell = {
    minHeight: '100vh',
    width: '100vw',
    overflowX: 'hidden',
    background: 'linear-gradient(180deg, #e8f5e9 0%, #ffffff 100%)',
  };

  // Offset for fixed navbar so content isn't hidden
  const main = {
    paddingTop: 80, // 64px nav + spacing
    paddingBottom: 24,
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
  };

  const content = {
    width: 'min(1100px, 92vw)',
  };

  return (
    <Router>
      <div style={shell}>
        <NavBar />
        <main style={main}>
          <div style={content}>
            <Routes>
              <Route path="/" element={<InferencePage />} />
              <Route path="/metrics" element={<MetricsPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
