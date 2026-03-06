import styles from './ProgressBar.module.css';

export default function ProgressBar({ progress, className = '', showLabel = false }) {
  // Ensure progress is between 0 and 100
  const normalizedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={`${styles.wrapper} ${className}`.trim()}>
      <div className={styles.track}>
        <div 
          className={styles.fill} 
          style={{ width: `${normalizedProgress}%` }}
        ></div>
      </div>
      {showLabel && <span className={styles.label}>{Math.round(normalizedProgress)}% Completo</span>}
    </div>
  );
}
