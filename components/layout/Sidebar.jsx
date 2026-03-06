import Link from 'next/link';
import styles from './Sidebar.module.css';

export default function Sidebar({ items = [], isOpen, toggleSidebar }) {
  return (
    <>
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`} 
        onClick={toggleSidebar}
      />
      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🤖</span>
            <span className={styles.logoText}>RPATraining</span>
          </div>
        </div>
        
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {items.map((item, index) => (
              <li key={index} className={styles.navItem}>
                <Link 
                  href={item.href} 
                  className={`${styles.navLink} ${item.active ? styles.active : ''}`}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  <span className={styles.navLabel}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
