import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { parentService } from "../../services/api";
import Sidebar from "../../components/Parent/Sidebar";

import GradesView from "../Student/GradesView";
import ScheduleView from "../Student/ScheduleView";
import AttendanceView from "../Student/AttendanceView";
import NotesView from "../Student/NotesView";
import CalendarView from "../Student/CalendarView";

const TABS = [
  { id: 'grades', label: 'Oceny', component: GradesView },
  { id: 'schedule', label: 'Plan Lekcji', component: ScheduleView },
  { id: 'attendance', label: 'Obecność', component: AttendanceView },
  { id: 'notes', label: 'Uwagi', component: NotesView },
  { id: 'calendar', label: 'Kalendarz', component: CalendarView },
];

const ParentDashboard = () => {
    const { logout, user } = useAuth();
    const [children, setChildren] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [activeTabId, setActiveTabId] = useState('grades');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const hasFetched = useRef(false);

    useEffect(() => {
        if (!user?.internalUserId) {
            console.log("DEBUG: Brak internalUserId w AuthContext. Obiekt user:", user);
            return;
        }

        setLoading(true);
        parentService.getChildrenByUserId(user.internalUserId)
            .then(res => {
                console.log("DEBUG: Sukces, dzieci:", res.data);
                setChildren(res.data || []);
                setError(null);
            })
            .catch(err => {
                console.error("DEBUG: Błąd pobierania:", err);
                setError("Błąd podczas pobierania danych dzieci.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, [user?.internalUserId]);

    if (loading) return <div style={{ padding: '50px' }}>Ładowanie danych rodzica...</div>;

    if (error) return <div style={{ padding: '50px', color: 'red' }}>{error}</div>;

    if (!selectedStudent) {
        return (
            <div style={{ padding: '40px', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                    <h1>Wybierz dziecko</h1>
                    <button onClick={logout} style={styles.logoutBtn}>Wyloguj się</button>
                </div>
                <div style={styles.grid}>
                    {children.length === 0 ? (
                        <p>Brak przypisanych dzieci do tego konta.</p>
                    ) : (
                        children.map(student => (
                            <div key={student.id} style={styles.card} onClick={() => setSelectedStudent(student)}>
                                <div style={styles.avatar}>
                                    {student.name ? student.name[0] : ""}{student.surname ? student.surname[0] : ""}
                                </div>
                                <h2 style={{ margin: '10px 0' }}>{student.name} {student.surname}</h2>
                                <p><strong>Klasa:</strong> {student.group?.name || 'Brak'}</p>
                                <p><strong>Data ur.:</strong> {student.birthDate}</p>
                                <div style={styles.viewBtn}>Zobacz profil</div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }

    const ActiveComponent = TABS.find(t => t.id === activeTabId)?.component;

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar
                activeTab={activeTabId}
                onTabChange={setActiveTabId}
                tabs={TABS}
                onBackToSelection={() => setSelectedStudent(null)}
            />
            <div style={{ flex: 1, padding: '20px', marginLeft: '200px' }}>
                <div style={styles.headerRow}>
                    <div>
                        <span style={{ color: '#666' }}>Podgląd dla:</span>
                        <h2 style={{ margin: 0 }}>{selectedStudent.name} {selectedStudent.surname} ({selectedStudent.group?.name})</h2>
                    </div>
                    <button onClick={logout} style={styles.logoutBtn}>Wyloguj się</button>
                </div>
                <hr />
                {/* Przekazujemy studentId wybranego dziecka do widoków ucznia */}
                {ActiveComponent && (
                    <ActiveComponent
                        overrideStudentId={selectedStudent.id}
                        overrideGroupId={selectedStudent.group?.id}
                    />
                )}
            </div>
        </div>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
    },
    card: {
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        textAlign: 'center',
        transition: 'transform 0.2s',
        border: '1px solid #eee'
    },
    avatar: {
        width: '60px', height: '60px', backgroundColor: '#007bff', color: 'white',
        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto', fontSize: '1.5rem', fontWeight: 'bold'
    },
    viewBtn: {
        marginTop: '15px', padding: '8px', backgroundColor: '#e7f3ff',
        color: '#007bff', borderRadius: '6px', fontWeight: 'bold'
    },
    headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
    logoutBtn: { padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};

export default ParentDashboard;