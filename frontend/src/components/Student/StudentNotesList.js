import React from 'react';

const getHeaderColor = (type) => {
    switch (type) {
        case 'Pozytywna':
        case 'Pochwała':
            return '#d4edda'; 
        case 'Negatywna':
            return '#f8d7da'; 
        default:
            return '#f8f9fa'; 
    }
};

const StudentNotesList = ({ notes }) => {
    if (!notes || notes.length === 0) {
        return <p>Brak zarejestrowanych uwag dla tego studenta.</p>;
    }

    const cardStyle = {
        border: '1px solid #ccc',
        borderRadius: '8px',
        marginBottom: '15px',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    };
    
    const bodyStyle = {
        padding: '15px',
        borderTop: '1px solid #eee',
    };

    return (
        <div>
            {notes.map((note) => (
                <div key={note.id} style={cardStyle}>
                    <div style={{ 
                        padding: '10px 15px', 
                        backgroundColor: getHeaderColor(note.type),
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontWeight: 'bold',
                    }}>
                        <span>{note.type} z {note.subjectName}</span>
                        <small>{note.date}</small>
                    </div>
                    
                    <div style={bodyStyle}>
                        <p style={{ margin: '0 0 10px 0', fontStyle: 'italic' }}>
                            "{note.description}"
                        </p>
                        <p style={{ margin: 0, textAlign: 'right', fontSize: '0.9em', color: '#666' }}>
                            Wystawił: {note.teacher}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StudentNotesList;