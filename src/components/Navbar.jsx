
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="custom-navbar navbar navbar-expand-lg">
      <div className="container">

        {/* Logo */}
        <a
          className="navbar-brand logo"
          href="#home"
          onClick={closeMenu}
        >
          <img
            src="/assets/images/creatix-logo.png"
            alt="Creatix India"
            className="navbar-logo"
          />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}
        </button>

        {/* Navigation Links */}
        <div
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <a
                className="nav-link"
                href="#home"
                onClick={closeMenu}
              >
                Home
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#work"
                onClick={closeMenu}
              >
                Our Work
              </a>
            </li>

            <li className="nav-item">
                 <a className="nav-link" href="#websites" onClick={closeMenu}>
  Websites
</a>
</li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#bts"
                onClick={closeMenu}
              >
                Behind The Scenes
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#contact"
                onClick={closeMenu}
              >
                Contact
              </a>
            </li>

            <li className="nav-item nav-contact-item">
              <a
                href="https://wa.me/919234483536"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-btn"
              >
                Let's Talk
                <ArrowUpRight size={18} />
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
