import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { teacherService, testService } from '../../services/api';

const TeacherTestsPanel = () => {
    const { user } = useAuth();
    const [mySubjects, setMySubjects] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        testDate: new Date().toISOString().split('T')[0],
        selectedRelationId: ''
    });

    useEffect(() => {
        teacherService.getSubjects(user.id)
            .then(res => setMySubjects(res.data))
            .catch(err => console.error("Błąd pobierania przedmiotów:", err));
    }, [user.id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const relation = mySubjects.find(s => s.id === parseInt(formData.selectedRelationId));
        
        if (!relation) return alert("Wybierz przedmiot i klasę!");

        const payload = {
            name: formData.name,
            testDate: formData.testDate,
            subjectId: relation.id,
            groupId: relation.group.id
        };

        try {
            await testService.create(payload);
            alert("Sprawdzian został dodany pomyślnie!");
            setFormData({ ...formData, name: '' });
        } catch (err) {
            alert("Błąd podczas zapisywania sprawdzianu.");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Zaplanuj nowy sprawdzian</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <label style={styles.label}>Przedmiot i Klasa:</label>
                    <select 
                        required
                        style={styles.input}
                        value={formData.selectedRelationId}
                        onChange={e => setFormData({...formData, selectedRelationId: e.target.value})}
                    >
                        <option value="">-- Wybierz przedmiot i klasę --</option>
                        {mySubjects && mySubjects.map(s => (
                            <option key={s.id} value={s.id}>
                                {(s.lesson?.name) || 'Brak nazwy'} - 
                                Klasa {(s.group?.groupNumber)}{s.group?.groupSign}
                            </option>
                        ))}
                    </select>

                    <label style={styles.label}>Nazwa sprawdzianu (np. Klasówka z działu 1):</label>
                    <input 
                        type="text"
                        required
                        style={styles.input}
                        placeholder="Wpisz nazwę..."
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                    />

                    <label style={styles.label}>Data sprawdzianu:</label>
                    <input 
                        type="date"
                        required
                        style={styles.input}
                        value={formData.testDate}
                        onChange={e => setFormData({...formData, testDate: e.target.value})}
                    />

                    <button type="submit" style={styles.submitBtn}>Zapisz sprawdzian w dzienniku</button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', padding: '40px' },
    card: { backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px' },
    title: { textAlign: 'center', color: '#333', marginBottom: '25px' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    label: { fontSize: '0.9rem', fontWeight: 'bold', color: '#555' },
    input: { padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' },
    submitBtn: { padding: '15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', marginTop: '10px' }
};

export default TeacherTestsPanel;