import { NavLink } from 'react-router-dom';

// Navigation bar displayed across all portfolio pages.
const Navbar = () => {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        {/* Portfolio logo */}
        <NavLink to="/" className="brand" aria-label="Portfolio home">
          MO<span>.</span>
        </NavLink>

        {/* Main navigation links */}
        <ul className="nav-links">
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/work">Work</NavLink>
          </li>

          <li>
            <NavLink to="/skills">Skills</NavLink>
          </li>

          <li>
            <NavLink to="/resources">Resources</NavLink>
          </li>

          <li>
            <NavLink to="/developer-setup">Developer Setup</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
