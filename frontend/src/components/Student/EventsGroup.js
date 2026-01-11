import React from 'react';

const headerStyle = {
    padding: '10px 0',
    borderBottom: '2px solid #007bff',
    marginBottom: '15px',
    color: '#007bff',
    fontSize: '1.2rem',
    fontWeight: 'bold'
};

const getEventColor = (type) => {
    switch (type) {
        case 'Egzamin': return '#dc3545'; 
        case 'Sprawdzian': return '#f39c12'; 
        case 'Kartkówka': return '#28a745'; 
        default: return '#6c757d'; 
    }
};

const EventsGroup = ({ title, events }) => {
    if (!events || events.length === 0) {
        return null;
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
                            borderRadius: '10px',
                            width: 'calc(50% - 10px)', 
                            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                            backgroundColor: '#fff',
                            borderLeft: `5px solid ${getEventColor(event.type)}` 
                        }}
                    >
                        <h4 style={{ 
                            margin: '0 0 10px 0', 
                            color: getEventColor(event.type),
                            fontSize: '1.1rem'
                        }}>
                            {event.type}: {event.subject}
                        </h4>
                        <div style={{ fontSize: '0.95rem', color: '#444', lineHeight: '1.6' }}>
                            <div><strong>Nazwa:</strong> {event.title}</div>
                            <div><strong>Data:</strong> {event.date}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EventsGroup;