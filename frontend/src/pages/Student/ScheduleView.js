import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjectService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';

const ScheduleView = () => {
    const { user } = useAuth();
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Aktualny użytkownik w ScheduleView:", user);

        if (user && user.groupId) {
            subjectService.getByGroupId(user.groupId)
                .then(res => {
                    setSubjects(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Błąd API:", err);
                    setError("Nie udało się pobrać planu lekcji.");
                    setLoading(false);
                });
        } else {
            // Jeśli użytkownik jest studentem, a nie ma groupId, to znaczy że dane są niepełne
            if (user?.role === 'student') {
                setError("Błąd: Twoje konto nie jest przypisane do żadnej klasy.");
            }
            setLoading(false);
        }
    }, [user]);

    if (loading) return <div style={{ padding: 20 }}>Ładowanie planu lekcji...</div>;
    if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;

    return (
        <div style={{ padding: '20px' }}>
            <h2 style={{ marginBottom: '20px' }}>Twój Plan Lekcji</h2>
            {subjects.length > 0 ? (
                <Timetable subjects={subjects} />
            ) : (
                <div style={styles.noData}>Brak lekcji do wyświetlenia dla Twojej klasy.</div>
            )}
        </div>
    );
};

const styles = {
    noData: { padding: '40px', textAlign: 'center', border: '2px dashed #ccc', borderRadius: '10px', color: '#888' }
};

export default ScheduleView;