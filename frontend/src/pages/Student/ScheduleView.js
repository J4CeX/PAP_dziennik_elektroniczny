import React, { useState, useEffect , useMemo} from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjectService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';

const getMonday = (d) => {
    const date = new Date(d);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(date.setDate(diff));
};

const ScheduleView = () => {
    const { user } = useAuth();
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentMonday, setCurrentMonday] = useState(getMonday(new Date()));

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
            if (user?.role === 'student') {
                setError("Błąd: Twoje konto nie jest przypisane do żadnej klasy.");
            }
            setLoading(false);
        }
    }, [user]);

    const changeWeek = (direction) => {
        const next = new Date(currentMonday);
        next.setDate(next.getDate() + (direction * 7));
        setCurrentMonday(next);
    };

    const weekDates = useMemo(() => {
        return Array.from({ length: 7 }, (_, i) => {
            const d = new Date(currentMonday);
            d.setDate(d.getDate() + i);
            return d;
        });
    }, [currentMonday]);

    if (loading) return <div style={{ padding: 20 }}>Ładowanie planu lekcji...</div>;
    if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;

    return (
        <div style={{ padding: '20px' }}>
            <h2 style={{ marginBottom: '20px' }}>Twój Plan Lekcji</h2>

            <div style={localStyles.navBar}>
                <button onClick={() => changeWeek(-1)} style={localStyles.navBtn}>&larr; Poprzedni</button>
                <div style={localStyles.weekInfo}>
                    Tydzień: <strong>{weekDates[0].toLocaleDateString()} - {weekDates[6].toLocaleDateString()}</strong>
                </div>
                <button onClick={() => changeWeek(1)} style={localStyles.navBtn}>Następny &rarr;</button>
            </div>

            {subjects.length > 0 ? (
                <Timetable subjects={subjects} weekDates={weekDates} />
            ) : (
                <div style={styles.noData}>Brak lekcji do wyświetlenia dla Twojej klasy.</div>
            )}
        </div>
    );
};

const localStyles = {
    navBar: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginBottom: '20px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' },
    navBtn: { padding: '8px 15px', cursor: 'pointer', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' },
    weekInfo: { fontSize: '1.1rem' }
};

const styles = {
    noData: { padding: '40px', textAlign: 'center', border: '2px dashed #ccc', borderRadius: '10px', color: '#888' }
};

export default ScheduleView;