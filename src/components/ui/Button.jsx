import { Link } from 'react-router-dom';
import styles from './Button.module.css';

export default function Button({ children, to, variant = 'primary', className = '', ...props }) {
  const combinedClassName = `${styles.button} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClassName} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
