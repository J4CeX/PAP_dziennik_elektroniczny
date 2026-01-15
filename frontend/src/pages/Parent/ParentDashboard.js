import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { parentService } from "../../services/api";
import Sidebar from "../../components/Parent/Sidebar";

import StudentGradesView from "../Student/StudentGradesView";
import ScheduleView from "../Student/ScheduleView";
import AttendanceView from "../Student/AttendanceView";
import NotesView from "../Student/NotesView";
import CalendarView from "../Student/CalendarView";

const TABS = [
  { id: 'grades', label: 'Oceny', component: StudentGradesView },
  { id: 'schedule', label: 'Plan Lekcji', component: ScheduleView },
  { id: 'attendance', label: 'Frekwencja', component: AttendanceView },
  { id: 'notes', label: 'Uwagi', component: NotesView },
  { id: 'calendar', label: 'Terminarz', component: CalendarView },
];

const ParentDashboard = () => {
    const { logout, user } = useAuth();
    const [children, setChildren] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [activeTabId, setActiveTabId] = useState('grades');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user?.userId) return;

        setLoading(true);
        parentService.getChildrenByUserId(user.userId)
            .then(res => {
                setChildren(res.data || []);
                setError(null);
            })
            .catch(() => setError("Błąd autoryzacji przy pobieraniu profili podopiecznych."))
            .finally(() => setLoading(false));
    }, [user?.userId]);

    if (loading) return <div style={styles.loader}>Inicjalizacja bezpiecznego połączenia...</div>;
    if (error) return <div style={styles.error}>{error}</div>;

    // EKRAN WYBORU DZIECKA (Selection Screen)
    if (!selectedStudent) {
        return (
            <div style={styles.selectionWrapper}>
                <div style={styles.glowTop}></div>
                <header style={styles.selectionHeader}>
                    <div>
                        <span style={styles.miniTag}>PANEL RODZICA</span>
                        <h1 style={styles.mainTitle}>Wybierz profil podopiecznego</h1>
                    </div>
                    <button onClick={logout} style={styles.logoutBtn}>Wyloguj</button>
                </header>

                <div style={styles.grid}>
                    {children.length === 0 ? (
                        <div style={styles.emptyInfo}>Brak powiązanych kont uczniowskich.</div>
                    ) : (
                        children.map(student => (
                            <div key={student.id} style={styles.glassCard} onClick={() => setSelectedStudent(student)}>
                                <div style={styles.avatar}>
                                    {student.name?.[0]}{student.surname?.[0]}
                                </div>
                                <h2 style={styles.cardName}>{student.name} {student.surname}</h2>
                                <div style={styles.cardMeta}>
                                    <span style={styles.metaLabel}>KLASA</span>
                                    <span style={styles.metaValue}>
                                        {student.group 
                                            ? `${student.group.groupNumber}${student.group.groupSign}`
                                            : 'Brak przypisania'}
                                    </span>
                                </div>
                                <div style={styles.viewAction}>Otwórz dziennik</div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }

    const ActiveComponent = TABS.find(t => t.id === activeTabId)?.component;

    return (
        <div style={styles.dashboardContainer}>
            <Sidebar
                activeTab={activeTabId}
                onTabChange={setActiveTabId}
                tabs={TABS}
                onBackToSelection={() => setSelectedStudent(null)}
                onLogout={logout}
            />
            <div style={styles.mainWrapper}>
                <header style={styles.header}>
                    <div style={styles.welcomeSection}>
                        <div style={styles.breadcrumb}>
                            <span onClick={() => setSelectedStudent(null)} style={styles.backLink}>Podopieczni</span>
                            <span style={{margin: '0 10px', opacity: 0.3}}>/</span>
                            <span style={{color: '#fff'}}>{selectedStudent.name} {selectedStudent.surname}</span>
                        </div>
                        <h2 style={styles.currentStudentTitle}>
                           {TABS.find(t => t.id === activeTabId)?.label}
                        </h2>
                    </div>
                    <button onClick={logout} style={styles.logoutBtn}>Wyloguj</button>
                </header>

                <main style={styles.contentArea}>
                    {ActiveComponent && (
                        <div style={{ animation: 'fadeIn 0.5s ease' }}>
                            <ActiveComponent
                                overrideStudentId={selectedStudent.id}
                                overrideGroupId={selectedStudent.group?.id}
                            />
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

const styles = {
    dashboardContainer: { display: 'flex', minHeight: '100vh', backgroundColor: '#0a0a0c', color: '#fff' },
    selectionWrapper: { padding: '60px 80px', minHeight: '100vh', position: 'relative', overflow: 'hidden', backgroundColor: '#0a0a0c' },
    glowTop: { position: 'absolute', top: '-150px', right: '-50px', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(111, 66, 193, 0.08) 0%, rgba(0,0,0,0) 70%)', zIndex: 0 },
    selectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px', position: 'relative', zIndex: 1 },
    miniTag: { fontSize: '0.7rem', fontWeight: '800', color: '#a259ff', letterSpacing: '2px' },
    mainTitle: { fontSize: '2.2rem', fontWeight: '800', margin: '5px 0', letterSpacing: '-1px' },
    
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px', position: 'relative', zIndex: 1 },
    glassCard: { 
        background: 'rgba(255, 255, 255, 0.02)', borderRadius: '30px', padding: '40px', 
        border: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center', cursor: 'pointer',
        transition: 'transform 0.3s ease, background 0.3s ease', backdropFilter: 'blur(10px)'
    },
    avatar: { 
        width: '80px', height: '80px', background: 'linear-gradient(135deg, #6f42c1 0%, #a259ff 100%)', 
        color: 'white', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 25px auto', fontSize: '2rem', fontWeight: '800', boxShadow: '0 10px 20px rgba(111, 66, 193, 0.2)' 
    },
    cardName: { fontSize: '1.4rem', fontWeight: '700', margin: '0 0 15px 0' },
    cardMeta: { display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '25px' },
    metaLabel: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px' },
    metaValue: { fontSize: '0.9rem', color: '#00fff2', fontWeight: '600' },
    viewAction: { color: '#a259ff', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' },

    mainWrapper: { flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '240px' },
    header: { 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '30px 50px',
        background: 'rgba(255, 255, 255, 0.01)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' 
    },
    breadcrumb: { fontSize: '0.85rem', marginBottom: '8px' },
    backLink: { color: 'rgba(255,255,255,0.4)', cursor: 'pointer', transition: 'color 0.2s' },
    currentStudentTitle: { margin: 0, fontSize: '1.5rem', fontWeight: '800' },
    
    contentArea: { padding: '40px 50px', flex: 1, overflowY: 'auto' },
    logoutBtn: { 
        padding: '12px 24px', background: 'transparent', color: 'rgba(255,255,255,0.4)', 
        border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' 
    },
    loader: { padding: '100px', textAlign: 'center', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' },
    error: { color: '#ff4d4f', padding: '50px', textAlign: 'center' },
    emptyInfo: { color: 'rgba(255,255,255,0.2)', gridColumn: '1/-1', textAlign: 'center', padding: '50px' }
};

export default ParentDashboard;