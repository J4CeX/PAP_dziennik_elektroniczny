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

  const [confirm, setConfirm] = useState({ 
    isOpen: false, 
    title: '', 
    message: '', 
    resolve: null 
  });

  const showError = (title, message) => {
    const cleanMessage = typeof message === 'object' 
      ? (message.message || JSON.stringify(message)) 
      : message;
    setNotification({ isOpen: true, title, message: cleanMessage, type: 'error' });
  };

  const showWarning = (title, message) => {
    setNotification({ isOpen: true, title, message, type: 'warning' });
  };

  // NOWA FUNKCJONALNOŚĆ: Okienko sukcesu
  const showSuccess = (title, message) => {
    setNotification({ isOpen: true, title, message, type: 'success' });
  };

  const closeNotification = () => {
    setNotification(prev => ({ ...prev, isOpen: false }));
  };

  const askConfirm = (title, message) => {
    return new Promise((resolve) => {
      setConfirm({ isOpen: true, title, message, resolve });
    });
  };

  const handleConfirmResponse = (choice) => {
    if (confirm.resolve) confirm.resolve(choice);
    setConfirm({ ...confirm, isOpen: false, resolve: null });
  };

  useEffect(() => {
    if (notification.isOpen) {
      const timer = setTimeout(closeNotification, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification.isOpen]);

  // Pomocnicza funkcja do dynamicznego wyboru koloru tła i ikony
  const getNotificationStyles = () => {
    switch (notification.type) {
      case 'success':
        return { backgroundColor: '#2e7d32', icon: '✓' };
      case 'warning':
        return { backgroundColor: '#ffa000', icon: '⚠️' };
      case 'error':
      default:
        return { backgroundColor: '#d32f2f', icon: '⚠️' };
    }
  };

  const currentStyles = getNotificationStyles();

  return (
    <NotificationContext.Provider value={{ showError, showWarning, showSuccess, askConfirm }}>
      {children}

      <div style={{
        ...styles.container,
        backgroundColor: currentStyles.backgroundColor,
        animation: notification.isOpen 
          ? 'slideUp 0.4s ease-out forwards' 
          : 'slideDown 0.4s ease-in forwards',
        visibility: notification.title ? 'visible' : 'hidden' 
      }}>
        <div style={styles.content}>
          <span style={styles.icon}>{currentStyles.icon}</span>
          <div style={styles.textContainer}>
            <span style={styles.title}>{notification.title}:</span>
            <span style={styles.message}>{notification.message}</span>
          </div>
        </div>
        <button onClick={closeNotification} style={styles.closeBtn}>✕</button>
      </div>

      {confirm.isOpen && (
        <div style={styles.overlay}>
          <div style={styles.confirmModal}>
            <div style={styles.confirmHeader}>
              <div style={styles.warningCircle}>?</div>
              <h3 style={styles.confirmTitle}>{confirm.title}</h3>
            </div>
            <p style={styles.confirmMessage}>{confirm.message}</p>
            <div style={styles.confirmActions}>
              <button 
                onClick={() => handleConfirmResponse(false)} 
                style={styles.cancelBtn}
              >
                Anuluj
              </button>
              <button 
                onClick={() => handleConfirmResponse(true)} 
                style={styles.confirmBtn}
              >
                Tak
              </button>
            </div>
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '20px',
    left: '50%',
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
  },
  content: { display: 'flex', alignItems: 'center', gap: '12px', marginRight: '20px' },
  icon: { fontSize: '20px' },
  textContainer: { display: 'flex', flexDirection: 'row', gap: '5px', fontSize: '0.95rem' },
  title: { fontWeight: 'bold', whiteSpace: 'nowrap' },
  message: { fontWeight: '400' },
  closeBtn: {
    background: 'none', border: 'none', color: 'white', fontSize: '18px',
    cursor: 'pointer', opacity: 0.8, padding: '5px', display: 'flex'
  },

  overlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
    justifyContent: 'center', alignItems: 'center', zIndex: 11000
  },
  confirmModal: {
    backgroundColor: 'white', padding: '30px', borderRadius: '16px',
    width: '350px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    animation: 'modalShow 0.3s ease-out'
  },
  confirmHeader: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', marginBottom: '15px'
  },
  warningCircle: {
    width: '50px', height: '50px', borderRadius: '50%', border: '3px solid #ffa000',
    color: '#ffa000', fontSize: '30px', fontWeight: 'bold',
    display: 'flex', justifyContent: 'center', alignItems: 'center'
  },
  confirmTitle: { margin: 0, color: '#333', fontSize: '1.3rem' },
  confirmMessage: { color: '#666', marginBottom: '25px', lineHeight: '1.5' },
  confirmActions: { display: 'flex', gap: '10px', justifyContent: 'center' },
  confirmBtn: {
    padding: '10px 20px', backgroundColor: '#ffa000', color: 'white',
    border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
  },
  cancelBtn: {
    padding: '10px 20px', backgroundColor: '#f5f5f5', color: '#333',
    border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
  }
};

export default NotificationProvider;