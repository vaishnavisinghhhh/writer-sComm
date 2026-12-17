
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <Link to="/" className={styles.brand}>
          writersComm
        </Link>

        <div className={styles.links}>
          <Link to="/about">About</Link>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </div>

      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} Writer's Comm. All rights reserved.
      </div>
    </footer>
  );
}
