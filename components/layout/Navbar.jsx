"use client";

import styles from './Navbar.module.css';
import { signOut } from 'next-auth/react';

export default function Navbar({ toggleSidebar, userTitle = "Usuário", userName = "Convidado" }) {
  
  const handleLogout = () => {
    signOut({ callbackUrl: '/login' });
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <button 
          className={styles.menuButton} 
          onClick={toggleSidebar}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <span className={styles.brand}>Plataforma RPA</span>
      </div>
      
      <div className={styles.right}>
        <div className={styles.userInfo} onClick={handleLogout} title="Sair do sistema">
          <div className={styles.userText}>
            <span className={styles.userName}>{userName}</span>
            <span className={styles.userTitle}>{userTitle}</span>
          </div>
          <div className={styles.userAvatar}>
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
}
