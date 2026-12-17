
import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import styles from "./Navigation.module.css";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          writersComm
        </Link>
      </div>

      <div className={styles.links}>
        <Link to="/stories" className={styles.navLink}>
          Stories
        </Link>

        <Link to="/sanctuaries" className={styles.navLink}>
          Sanctuaries
        </Link>

        <Link to="/about" className={styles.navLink}>
          About
        </Link>
      </div>

      <div className={styles.actions}>
        <Link to="/login" className={styles.loginLink}>
          Log in
        </Link>

        <div className={styles.beginWriting}>
          <Button to="/login" variant="primary">
            Begin Writing
          </Button>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          <span className={menuOpen ? styles.openLine1 : ""}></span>
          <span className={menuOpen ? styles.openLine2 : ""}></span>
          <span className={menuOpen ? styles.openLine3 : ""}></span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <Link to="/stories" onClick={closeMenu}>
          Stories
        </Link>

        <Link to="/sanctuaries" onClick={closeMenu}>
          Sanctuaries
        </Link>

        <Link to="/about" onClick={closeMenu}>
          About
        </Link>

        <Link to="/login" onClick={closeMenu}>
          Log in
        </Link>

        <Link
          to="/login"
          className={styles.mobileBeginWriting}
          onClick={closeMenu}
        >
          Begin Writing
        </Link>
      </div>
    </nav>
  );
}
