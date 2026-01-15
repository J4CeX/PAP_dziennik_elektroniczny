import React from 'react';

const StudentNotesList = ({ notes }) => {
    if (!notes || notes.length === 0) {
        return (
          <div style={styles.emptyBox}>
            Brak zarejestrowanych uwag.
          </div>
        );
    }

    const getTypeStyles = (type) => {
        const isPos = type.toLowerCase() === 'positive';
        return {
            color: isPos ? '#8899A6' : '#FF4B4B',
            label: isPos ? 'WPIS POZYTYWNY' : 'WPIS NEGATYWNY',
        };
    };

    return (
        <div style={styles.listContainer}>
            {notes.map((note) => {
                const theme = getTypeStyles(note.type);
                return (
                    <div key={note.id} style={styles.noteCard}>
                        <div style={styles.cardHeader}>
                            <div style={styles.metaLeft}>
                                <span style={{ ...styles.typeLabel, color: theme.color }}>
                                    {theme.label}
                                </span>
                                <h3 style={styles.subjectText}>{note.subjectName}</h3>
                            </div>
                            <span style={styles.dateText}>{note.date}</span>
                        </div>
                        
                        <div style={styles.descriptionContent}>
                            <p style={styles.description}>{note.description}</p>
                        </div>
                        
                        <div style={styles.cardFooter}>
                            <span style={styles.teacherInfo}>
                                Wystawione przez: <strong style={styles.teacherName}>{note.teacher}</strong>
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const styles = {
    listContainer: { 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '16px',
        animation: 'fadeIn 0.5s ease'
    },
    noteCard: {
        background: 'rgba(255, 255, 255, 0.02)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        padding: '24px',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    cardHeader: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start' 
    },
    metaLeft: { 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '4px' 
    },
    typeLabel: {
        fontSize: '0.65rem',
        fontWeight: '700',
        letterSpacing: '1.2px',
        opacity: 0.8
    },
    subjectText: { 
        color: '#ffffff', 
        fontWeight: '600', 
        fontSize: '1.05rem', 
        margin: 0 
    },
    dateText: { 
        color: 'rgba(255, 255, 255, 0.2)', 
        fontSize: '0.8rem' 
    },
    descriptionContent: {
        padding: '4px 0'
    },
    description: { 
        margin: 0, 
        fontSize: '0.95rem', 
        lineHeight: '1.6', 
        color: 'rgba(255, 255, 255, 0.7)',
        fontWeight: '400'
    },
    cardFooter: { 
        marginTop: '8px',
        paddingTop: '16px',
        borderTop: '1px solid rgba(255, 255, 255, 0.03)'
    },
    teacherInfo: { 
        fontSize: '0.75rem', 
        color: 'rgba(255, 255, 255, 0.3)' 
    },
    teacherName: { 
        color: 'rgba(255, 255, 255, 0.5)', 
        fontWeight: '500' 
    },
    emptyBox: {
        padding: '40px',
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.01)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.03)',
        color: 'rgba(255, 255, 255, 0.2)',
        fontSize: '0.9rem'
    }
};

export default StudentNotesList;