import React from 'react';

const Sidebar = ({ activeTab, onTabChange, tabs }) => {
  return (
    <div style={styles.sidebarContainer}>
      <div style={styles.brandSection}>
        <div style={styles.logoDot}></div>
        <h3 style={styles.brandTitle}>Dziennik<span style={styles.brandAccent}>PAP</span></h3>
      </div>
      
      <nav style={styles.navStack}>
        {tabs.map((tab) => {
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
    </div>
  );
};

const styles = {
  sidebarContainer: {
    width: '240px',
    background: 'rgba(10, 10, 12, 0.8)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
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
    padding: '0 15px 40px 15px',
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
  navStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1,
  },
  navItem: {
    position: 'relative',
    padding: '14px 20px',
    cursor: 'pointer',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
  activeNavItem: {
    backgroundColor: 'rgba(111, 66, 193, 0.15)',
    color: '#fff',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    width: '4px',
    height: '60%',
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
    fontSize: '0.75rem',
    color: 'rgba(255,255,255,0.3)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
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