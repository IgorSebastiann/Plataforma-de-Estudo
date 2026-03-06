"use client";

import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import styles from './Layout.module.css';

export default function RootLayoutContainer({ children, sidebarItems, user }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={styles.layoutWrapper}>
      <Sidebar 
        items={sidebarItems} 
        isOpen={isSidebarOpen} 
        toggleSidebar={toggleSidebar} 
      />
      
      <div className={styles.mainContent}>
        <Navbar 
          toggleSidebar={toggleSidebar} 
          userName={user?.name || 'Convidado'}
          userTitle={user?.role === 'ADMIN' ? 'Administrador' : 'Aluno'}
        />
        <main className={styles.pageContent}>
          {children}
        </main>
      </div>
    </div>
  );
}
