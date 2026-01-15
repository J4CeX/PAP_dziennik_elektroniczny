import React from 'react';

const Sidebar = ({ activeTab, onTabChange, tabs, onBackToSelection }) => {
  return (
    <div style={styles.sidebarContainer}>
      <div style={styles.brandSection}>
        <div style={styles.logoDot}></div>
        <h3 style={styles.brandTitle}>Dziennik<span style={styles.brandAccent}>PAP</span></h3>
      </div>
      
      <div style={styles.sectionLabel}>Panel Rodzica</div>

      {/* PRZYCISK POWROTU - Stylizowany na element systemowy */}
      <div style={styles.backButton} onClick={onBackToSelection}>
        <span style={{ fontSize: '1.1rem' }}>⇠</span> 
        <span>Powrót do dzieci</span>
      </div>

      <nav style={styles.navStack}>
        {tabs?.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <div
              key={tab.id}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.activeNavItem : {}),
              }}
              onClick={() => onTabChange(tab.id)}
            >
              {isActive && <div style={styles.activeIndicator} />}
              <span style={{ 
                zIndex: 2, 
                transition: 'all 0.3s ease',
                color: isActive ? '#fff' : 'rgba(255,255,255,0.5)'
              }}>
                {tab.label}
              </span>
            </div>
          );
        })}
      </nav>

      <div style={styles.sidebarFooter}>
        <div style={styles.systemStatus}>
          <div style={styles.pulseDot}></div>
          Status: Aktywny
        </div>
      </div>
    </div>
  );
};

const styles = {
  sidebarContainer: {
    width: '240px',
    background: 'rgba(10, 10, 12, 0.9)',
    backdropFilter: 'blur(25px)',
    WebkitBackdropFilter: 'blur(25px)',
    color: 'white',
    padding: '30px 15px',
    height: '100vh', 
    boxSizing: 'border-box',
    position: 'fixed',
    left: 0,
    top: 0,
    borderRight: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1000,
  },
  brandSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '0 15px 30px 15px',
  },
  logoDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: '#6f42c1',
    boxShadow: '0 0 15px #6f42c1',
  },
  brandTitle: {
    margin: 0,
    fontSize: '1.2rem',
    fontWeight: '700',
    letterSpacing: '-0.5px',
  },
  brandAccent: {
    color: '#6f42c1',
    marginLeft: '2px'
  },
  sectionLabel: {
    fontSize: '0.65rem',
    color: 'rgba(255,255,255,0.25)',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    padding: '0 15px 10px 15px',
    fontWeight: '700'
  },
  backButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 15px',
    margin: '0 5px 25px 5px',
    cursor: 'pointer',
    borderRadius: '12px',
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.6)',
    backgroundColor: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.05)',
    transition: 'all 0.3s ease',
    fontWeight: '500'
  },
  navStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    flex: 1,
  },
  navItem: {
    position: 'relative',
    padding: '14px 20px',
    cursor: 'pointer',
    borderRadius: '12px',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
  activeNavItem: {
    backgroundColor: 'rgba(111, 66, 193, 0.12)',
    color: '#fff',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    width: '4px',
    height: '50%',
    backgroundColor: '#6f42c1',
    borderRadius: '0 4px 4px 0',
    boxShadow: '0 0 10px #6f42c1',
  },
  sidebarFooter: {
    padding: '20px 15px',
    borderTop: '1px solid rgba(255,255,255,0.05)',
  },
  systemStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '0.7rem',
    color: 'rgba(255,255,255,0.3)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '600'
  },
  pulseDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#28a745',
    boxShadow: '0 0 8px #28a745',
  }
};

export default Sidebar;