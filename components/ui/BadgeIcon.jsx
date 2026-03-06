import styles from './BadgeIcon.module.css';

export default function BadgeIcon({ icon, name, description, unlocked = false }) {
  return (
    <div className={`${styles.badge} ${unlocked ? styles.unlocked : styles.locked}`} title={description}>
      <div className={styles.iconWrapper}>
        <span className={styles.icon}>{icon}</span>
      </div>
      <span className={styles.name}>{name}</span>
    </div>
  );
}
