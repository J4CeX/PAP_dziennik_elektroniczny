import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { subjectService } from '../../services/api';
import Timetable from '../../components/Administrator/Timetable';

const getMonday = (d) => {
    const date = new Date(d);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(date.setDate(diff));
};

const ScheduleView = ({ overrideGroupId }) => {
    const { user } = useAuth();
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentMonday, setCurrentMonday] = useState(getMonday(new Date()));

    useEffect(() => {
        const effectiveGroupId = overrideGroupId || user?.groupId;

        if (effectiveGroupId) {
            setLoading(true);
            subjectService.getByGroupId(effectiveGroupId)
                .then(res => {
                    setSubjects(res.data);
                    setError(null);
                })
                .catch(err => {
                    console.error("Błąd API:", err);
                    setError("Nie udało się pobrać planu lekcji.");
                })
                .finally(() => setLoading(false));
        } else {
            setError("Błąd: Konto nie jest przypisane do żadnej klasy.");
            setLoading(false);
        }
    }, [user?.groupId, overrideGroupId]); 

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

    if (loading) return <div style={styles.statusText}>Synchronizacja harmonogramu...</div>;
    if (error) return <div style={styles.errorText}>{error}</div>;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Plan Zajęć</h2>
                <div style={styles.navBar}>
                    <button onClick={() => changeWeek(-1)} style={styles.navBtn}>&larr;</button>
                    <div style={styles.weekInfo}>
                        {weekDates[0].toLocaleDateString()} — {weekDates[6].toLocaleDateString()}
                    </div>
                    <button onClick={() => changeWeek(1)} style={styles.navBtn}>&rarr;</button>
                </div>
            </div>

            {subjects.length > 0 ? (
                <div style={styles.timetableWrapper}>
                    <Timetable subjects={subjects} weekDates={weekDates} />
                </div>
            ) : (
                <div style={styles.noData}>Brak zaplanowanych zajęć dla tej klasy.</div>
            )}
        </div>
    );
};

const styles = {
    container: { animation: 'fadeIn 0.5s ease' },
    header: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px' 
    },
    title: { fontSize: '1.8rem', fontWeight: '800', color: '#fff', margin: 0 },
    navBar: { 
        display: 'flex', 
        alignItems: 'center', 
        gap: '15px', 
        background: 'rgba(255,255,255,0.03)', 
        padding: '8px 15px', 
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.05)'
    },
    navBtn: { 
        background: 'transparent', 
        border: 'none', 
        color: '#a259ff', 
        fontSize: '1.2rem', 
        cursor: 'pointer',
        fontWeight: 'bold'
    },
    weekInfo: { fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' },
    timetableWrapper: {
        background: 'rgba(255,255,255,0.02)',
        borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.05)',
        padding: '20px',
        backdropFilter: 'blur(10px)'
    },
    statusText: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' },
    errorText: { color: '#ff4d4f', padding: '20px', textAlign: 'center' },
    noData: { 
        padding: '60px', 
        textAlign: 'center', 
        color: 'rgba(255,255,255,0.2)', 
        background: 'rgba(255,255,255,0.01)', 
        borderRadius: '20px',
        border: '1px dashed rgba(255,255,255,0.1)'
    }
};

export default ScheduleView;