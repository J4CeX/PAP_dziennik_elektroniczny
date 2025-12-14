import React from 'react';

// Styl dla nagłówka sekcji
const headerStyle = {
    padding: '10px 0',
    borderBottom: '2px solid #007bff',
    marginBottom: '15px',
    color: '#007bff',
};

// Funkcja pomocnicza do określania koloru zdarzenia
const getEventColor = (type) => {
    switch (type) {
        case 'Egzamin': return '#dc3545'; // Czerwony
        case 'Sprawdzian': return '#ffc107'; // Żółty
        case 'Kartkówka': return '#28a745'; // Zielony
        default: return '#6c757d'; 
    }
};

const EventsGroup = ({ title, events }) => {
    if (!events || events.length === 0) {
        return <p>Brak zdarzeń w tej kategorii.</p>;
    }

    return (
        <div style={{ marginBottom: '40px' }}>
            <h2 style={headerStyle}>{title} ({events.length})</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {events.map((event) => (
                    <div 
                        key={event.id} 
                        style={{ 
                            border: '1px solid #eee', 
                            padding: '15px', 
                            borderRadius: '6px',
                            width: 'calc(50% - 10px)', // Dwa elementy w rzędzie
                            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        }}
                    >
                        <h4 style={{ 
                            margin: '0 0 10px 0', 
                            color: getEventColor(event.type),
                            borderBottom: '1px dotted #ccc'
                        }}>
                            {event.type} z {event.subjectName}
                        </h4>
                        <p>
                            <strong>Data:</strong> {event.date}<br />
                            <strong>Opis:</strong> {event.description}<br />
                            <strong>Nauczyciel:</strong> {event.teacher}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EventsGroup;