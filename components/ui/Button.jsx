import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const btnClass = `${styles.btn} ${styles[variant]} ${className}`.trim();

  return (
    <button className={btnClass} {...props}>
      {children}
    </button>
  );
}
