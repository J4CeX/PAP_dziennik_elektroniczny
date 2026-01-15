import React from 'react';

const DAYS_ORDER = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

const groupScheduleByDay = (schedule) => {
    return schedule.reduce((acc, lesson) => {
        const day = lesson.dayOfWeek;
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

    const groupedSchedule = groupScheduleByDay(schedule);
    
    const sortedDays = DAYS_ORDER.filter(day => groupedSchedule[day]);

    return (
        <div style={{ maxWidth: '800px', margin: '20px auto' }}>
            {weekDates.map((date) => {
                const dayNameRaw = date.toLocaleDateString('pl-PL', { weekday: 'long' });
                const dayName = dayNameRaw.charAt(0).toUpperCase() + dayNameRaw.slice(1);
                const lessons = groupedSchedule[dayName] || [];

                return (
                    <div key={date.toISOString()} style={styles.dayContainer}>
                        <div style={styles.dayHeader}>
                            <div style={{ fontWeight: 'bold' }}>{dayName}</div>
                            <div style={styles.dateSubtitle}>
                                {date.toLocaleDateString('pl-PL')}
                            </div>
                        </div>
                        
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
                                {lessons.length > 0 ? (
                                    lessons.map(lesson => (
                                        <tr key={lesson.id} style={styles.tr}>
                                            <td style={styles.td}>{lesson.startTime} - {lesson.endTime}</td>
                                            <td style={styles.td}><strong>{lesson.subjectName}</strong></td>
                                            <td style={styles.td}>{lesson.teacher}</td>
                                            <td style={styles.td}>{lesson.room}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" style={{...styles.td, textAlign: 'center', color: '#ccc'}}>Brak lekcji</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                );
            })}
        </div>
    );
};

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
    dateSubtitle: { fontSize: '0.75em', opacity: 0.8 },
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