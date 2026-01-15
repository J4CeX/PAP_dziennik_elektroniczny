import React, {useState} from "react";
import { useAuth } from "../../context/AuthContext";
import Sidebar from "../../components/Parent/Sidebar";


const ParentDashboard = () => {
    const [activeTabId, setActiveTabId] = useState('overview');
    const { logout } = useAuth();

    const getActiveComponent = () => {
        // Placeholder for future tab components
        return null;
    };

    const ActiveComponent = getActiveComponent();

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar
                activeTab={activeTabId}
                onTabChange={setActiveTabId}
                onLogout={logout}
            />
            <div style={{ flex: 1, padding: '20px', marginLeft: '200px' }}>
                <div style={styles.headerRow}>
                    <h1>Panel Rodzica</h1>
                    <button onClick={logout} style={styles.logoutTopBtn}>Wyloguj się</button>
                </div>
                {
                    ActiveComponent ? <ActiveComponent /> : <p>Wybierz zakładkę.</p>
                }
            </div>
        </div>
    );
}

const styles = {
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  logoutTopBtn: {
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};

export default ParentDashboard;