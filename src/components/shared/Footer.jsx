import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.brand}>writersComm</div>
        <div className={styles.links}>
          <Link to="#about">About</Link>
          <Link to="#privacy">Privacy</Link>
          <Link to="#terms">Terms</Link>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} Writer's Comm. All rights reserved.
      </div>
    </footer>
  );
}
