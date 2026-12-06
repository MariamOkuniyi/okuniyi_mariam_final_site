// Footer displayed across all portfolio pages.
const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div>
          <h3>Mariam Okuniyi</h3>
          <p>Full Stack Web Developer | Software QA Engineer</p>
        </div>

        <div className="footer-links">
          <a href="https://github.com/MariamOkuniyi" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Mariam Okuniyi. All rights reserved.</p>

        <p>RRC Polytech | WEBD-3012 | Assignment 14</p>
      </div>
    </footer>
  );
};

export default Footer;
