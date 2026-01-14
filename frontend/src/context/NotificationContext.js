import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext(null);
export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState({ 
    isOpen: false, 
    title: '', 
    message: '', 
    type: 'error' 
  });

  const showError = (title, message) => {
    setNotification({ isOpen: true, title, message, type: 'error' });
  };

  const showWarning = (title, message) => {
    setNotification({ isOpen: true, title, message, type: 'warning' });
  };

  const closeNotification = () => {
    setNotification(prev => ({ ...prev, isOpen: false }));
  };

  // Opcjonalne: automatyczne zamykanie po 5 sekundach
  useEffect(() => {
    if (notification.isOpen) {
      const timer = setTimeout(closeNotification, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification.isOpen]);

  return (
    <NotificationContext.Provider value={{ showError, showWarning }}>
      {children}
      
      {/* Usunęliśmy warunek notification.isOpen && */}
      <div style={{
        ...styles.container,
        backgroundColor: notification.type === 'error' ? '#d32f2f' : '#ffa000',
        // Dynamicznie zmieniamy animację w zależności od stanu isOpen
        animation: notification.isOpen 
          ? 'slideUp 0.4s ease-out forwards' 
          : 'slideDown 0.4s ease-in forwards',
        // Na starcie, gdy aplikacja się ładuje, okienko musi być ukryte
        visibility: notification.title ? 'visible' : 'hidden' 
      }}>
        <div style={styles.content}>
          <span style={styles.icon}>⚠️</span>
          <div style={styles.textContainer}>
            <span style={styles.title}>{notification.title}:</span>
            <span style={styles.message}>{notification.message}</span>
          </div>
        </div>
        <button onClick={closeNotification} style={styles.closeBtn}>✕</button>
      </div>
    </NotificationContext.Provider>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    minWidth: '300px',
    maxWidth: '600px',
    padding: '12px 20px',
    borderRadius: '8px',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    zIndex: 10000,
    animation: 'slideUp 0.4s ease-out forwards', // Animacja wypływania
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginRight: '20px'
  },
  icon: {
    fontSize: '20px'
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: '5px',
    fontSize: '0.95rem'
  },
  title: {
    fontWeight: 'bold',
    whiteSpace: 'nowrap'
  },
  message: {
    fontWeight: '400'
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '18px',
    cursor: 'pointer',
    opacity: 0.8,
    padding: '5px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.2s'
  }
};

export default NotificationProvider;