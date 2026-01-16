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

  const getNotificationStyles = () => {
    switch (notification.type) {
      case 'success':
        return { backgroundColor: 'rgba(0, 255, 242, 0.9)', color: '#000', icon: '✓' };
      case 'warning':
        return { backgroundColor: 'rgba(255, 160, 0, 0.9)', color: '#fff', icon: '⚠️' };
      case 'error':
      default:
        return { backgroundColor: 'rgba(211, 47, 47, 0.9)', color: '#fff', icon: '✕' };
    }
  };

  const currentStyles = getNotificationStyles();

  return (
    <NotificationContext.Provider value={{ showError, showWarning, showSuccess, askConfirm }}>
      {children}

      {/* TOAST NOTIFICATION */}
      <div style={{
        ...styles.container,
        backgroundColor: currentStyles.backgroundColor,
        color: currentStyles.color,
        transform: notification.isOpen ? 'translate(-50%, 0)' : 'translate(-50%, 150%)',
        opacity: notification.isOpen ? 1 : 0,
        visibility: notification.isOpen ? 'visible' : 'hidden' 
      }}>
        <div style={styles.content}>
          <span style={styles.icon}>{currentStyles.icon}</span>
          <div style={styles.textContainer}>
            <span style={styles.title}>{notification.title}</span>
            <span style={styles.message}>{notification.message}</span>
          </div>
        </div>
        <button onClick={closeNotification} style={{...styles.closeBtn, color: currentStyles.color}}>✕</button>
      </div>

      {/* MODERN CONFIRM MODAL */}
      {confirm.isOpen && (
        <div style={styles.overlay}>
          <div style={styles.glassConfirmModal}>
            <div style={styles.confirmHeader}>
              <div style={styles.questionIcon}>?</div>
              <h3 style={styles.confirmTitle}>{confirm.title}</h3>
              <p style={styles.confirmMessage}>{confirm.message}</p>
            </div>
            
            <div style={styles.confirmActions}>
              <button 
                onClick={() => handleConfirmResponse(false)} 
                style={styles.modernCancelBtn}
              >
                Anuluj
              </button>
              <button 
                onClick={() => handleConfirmResponse(true)} 
                style={styles.modernConfirmBtn}
              >
                Zatwierdź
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
    bottom: '30px',
    left: '50%',
    minWidth: '350px',
    padding: '16px 24px',
    borderRadius: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
    zIndex: 10000,
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    backdropFilter: 'blur(10px)',
  },
  content: { display: 'flex', alignItems: 'center', gap: '15px' },
  icon: { fontSize: '1.2rem', fontWeight: 'bold' },
  textContainer: { display: 'flex', flexDirection: 'column', gap: '2px' },
  title: { fontWeight: '800', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' },
  message: { fontSize: '0.9rem', opacity: 0.9 },
  closeBtn: { background: 'none', border: 'none', fontSize: '1.1rem', cursor: 'pointer', opacity: 0.5 },

  overlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 11000,
    animation: 'fadeIn 0.3s ease'
  },
  glassConfirmModal: {
    background: '#0d0d0f',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '40px',
    borderRadius: '30px',
    width: '380px',
    textAlign: 'center',
    boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
  },
  confirmHeader: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' },
  questionIcon: {
    width: '60px', height: '60px', borderRadius: '20px', 
    background: 'rgba(162, 89, 255, 0.1)', color: '#a259ff',
    fontSize: '1.8rem', fontWeight: '800', display: 'flex', 
    justifyContent: 'center', alignItems: 'center', marginBottom: '10px'
  },
  confirmTitle: { margin: 0, color: '#fff', fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.5px' },
  confirmMessage: { color: 'rgba(255,255,255,0.4)', marginBottom: '30px', lineHeight: '1.6', fontSize: '0.95rem' },
  
  confirmActions: { display: 'flex', gap: '12px' },
  modernConfirmBtn: {
    flex: 1, padding: '14px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)',
    color: 'white', border: 'none', borderRadius: '14px', cursor: 'pointer', fontWeight: '800', fontSize: '0.9rem'
  },
  modernCancelBtn: {
    flex: 1, padding: '14px', background: 'rgba(255,255,255,0.03)',
    color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '14px', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem'
  }
};

export default NotificationProvider;