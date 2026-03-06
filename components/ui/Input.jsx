import styles from './Input.module.css';

export default function Input({ label, error, className = '', id, ...props }) {
  return (
    <div className={`${styles.wrapper} ${className}`.trim()}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <input 
        id={id} 
        className={`${styles.input} ${error ? styles.inputError : ''}`} 
        {...props} 
      />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
