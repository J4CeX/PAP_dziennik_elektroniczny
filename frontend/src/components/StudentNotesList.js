import React from 'react';

// Funkcja pomocnicza do ustawiania koloru nagłówka karty w zależności od typu uwagi
const getHeaderColor = (type) => {
    switch (type) {
        case 'Pozytywna':
        case 'Pochwała':
            return '#d4edda'; // Zielony
        case 'Negatywna':
            return '#f8d7da'; // Czerwony
        default:
            return '#f8f9fa'; // Szary
    }
};

const StudentNotesList = ({ notes }) => {
    if (!notes || notes.length === 0) {
        return <p>Brak zarejestrowanych uwag dla tego studenta.</p>;
    }

    // Główne style dla pojedynczej uwagi (karty)
    const cardStyle = {
        border: '1px solid #ccc',
        borderRadius: '8px',
        marginBottom: '15px',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    };
    
    // Styl dla sekcji szczegółów
    const bodyStyle = {
        padding: '15px',
        borderTop: '1px solid #eee',
    };

    return (
        <div>
            {notes.map((note) => (
                <div key={note.id} style={cardStyle}>
                    
                    {/* Sekcja Nagłówka (Kolor zależny od typu) */}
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
                    
                    {/* Sekcja Szczegółów i Opisu */}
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