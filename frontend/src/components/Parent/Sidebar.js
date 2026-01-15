import React from 'react';

const style = {
  container: {
    width: '200px',
    backgroundColor: '#333',
    color: 'white',
    padding: '10px',
    height: '100vh',
    boxSizing: 'border-box',
    position: 'fixed',
  },
  item: {
    padding: '10px',
    cursor: 'pointer',
    marginBottom: '5px',
    borderRadius: '4px',
    transition: '0.2s'
  },
  activeItem: {
    backgroundColor: '#007bff',
    fontWeight: 'bold',
  },
  backItem: {
    backgroundColor: '#6c757d',
    marginBottom: '20px',
    textAlign: 'center',
    fontSize: '0.9rem'
  }
};

const Sidebar = ({ activeTab, onTabChange, tabs, onBackToSelection }) => {
  return (
    <div style={style.container}>
      <div style={{...style.item, ...style.backItem}} onClick={onBackToSelection}>
        ⬅ Zmień dziecko
      </div>
      <h3>Nawigacja</h3>
      {tabs?.map((tab) => {
        const isActive = activeTab === tab.id;
        const itemStyle = isActive
          ? { ...style.item, ...style.activeItem }
          : style.item;

        return (
          <div
            key={tab.id}
            style={itemStyle}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </div>
        );
      })}
    </div>
  );
};

export default Sidebar;