import React from 'react';

// Stała tablica z kolejnością dni tygodnia (kluczowa dla sortowania)
const DAYS_ORDER = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

// Funkcja pomocnicza grupująca lekcje po dniu tygodnia
const groupScheduleByDay = (schedule) => {
    return schedule.reduce((acc, lesson) => {
        const day = lesson.dayOfWeek;
        // Tworzymy tablicę dla danego dnia, jeśli jej jeszcze nie ma
        if (!acc[day]) {
            acc[day] = [];
        }
        acc[day].push(lesson);
        return acc;
    }, {});
};

const WeeklyScheduleTable = ({ schedule }) => {
    if (!schedule || schedule.length === 0) {
        return <p>Brak planu lekcji do wyświetlenia.</p>;
    }

    // Grupujemy dane, a następnie pobieramy klucze (nazwy dni)
    const groupedSchedule = groupScheduleByDay(schedule);
    
    // Sortujemy dni zgodnie z polskim kalendarzem
    const sortedDays = DAYS_ORDER.filter(day => groupedSchedule[day]);

    return (
        <div style={{ maxWidth: '800px', margin: '20px auto' }}>
            {sortedDays.map(day => (
                <div key={day} style={styles.dayContainer}>
                    <h2 style={styles.dayHeader}>{day}</h2>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Godzina</th>
                                <th style={styles.th}>Przedmiot</th>
                                <th style={styles.th}>Nauczyciel</th>
                                <th style={styles.th}>Sala</th>
                            </tr>
                        </thead>
                        <tbody>
                            {groupedSchedule[day].map(lesson => (
                                <tr key={lesson.id} style={styles.tr}>
                                    <td style={styles.td}>{lesson.startTime} - {lesson.endTime}</td>
                                    <td style={styles.td}>{lesson.subjectName}</td>
                                    <td style={styles.td}>{lesson.teacher}</td>
                                    <td style={styles.td}>{lesson.room}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ))}
        </div>
    );
};

// Proste style dla czytelności
const styles = {
    dayContainer: {
        marginBottom: '30px',
        border: '1px solid #ccc',
        borderRadius: '6px',
        overflow: 'hidden',
    },
    dayHeader: {
        backgroundColor: '#007bff',
        color: 'white',
        padding: '10px 15px',
        margin: 0,
        fontSize: '1.2em',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    th: {
        padding: '10px',
        textAlign: 'left',
        backgroundColor: '#f8f9fa',
        borderBottom: '2px solid #ccc',
    },
    td: {
        padding: '10px',
        borderBottom: '1px solid #eee',
    },
    tr: {
        ':nth-child(even)': {
            backgroundColor: '#f2f2f2'
        }
    }
};

export default WeeklyScheduleTable;