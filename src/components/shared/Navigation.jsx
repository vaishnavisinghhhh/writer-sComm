import { Link } from "react-router-dom";
import Button from "../ui/Button";
import styles from "./Navigation.module.css";

export default function Navigation() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <Link to="/" className={styles.logo}>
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
      </div>
    </nav>
  );
}