import React from 'react';

// Definicja stylu dla aktywnych/nieaktywnych elementów
const style = {
  container: {
    width: '200px',
    backgroundColor: '#333',
    color: 'white',
    padding: '10px',
    height: '100vh', // Cała wysokość widoku
  },
  item: {
    padding: '10px',
    cursor: 'pointer',
    marginBottom: '5px',
    borderRadius: '4px',
  },
  activeItem: {
    backgroundColor: '#007bff', // Niebieskie tło dla aktywnej zakładki
    fontWeight: 'bold',
  }
};

const Sidebar = ({ activeTab, onTabChange, tabs }) => {
  return (
    <div style={style.container}>
      <h3>Nawigacja</h3>
      {tabs.map((tab) => {
        // Sprawdzenie, czy bieżący element jest aktywną zakładką
        const isActive = activeTab === tab.id;
        
        // Zastosowanie stylu aktywnego elementu, jeśli jest aktywny
        const itemStyle = isActive 
          ? { ...style.item, ...style.activeItem } 
          : style.item;

        return (
          <div
            key={tab.id}
            style={itemStyle}
            // Po kliknięciu wywołujemy funkcję przekazaną z komponentu nadrzędnego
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