import React, { useState, useEffect } from 'react';
import { studentService } from '../services/api';

const ParentForm = ({ onSubmit, onCancel }) => {
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [gender, setGender] = useState('Male');
    const [birthDate, setBirthDate] = useState('');

    const [allStudents, setAllStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStudents, setSelectedStudents] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        studentService.getAll().then(res => setAllStudents(res.data));
    }, []);

    const filteredStudents = allStudents.filter(s =>
        (s.name + " " + s.surname).toLowerCase().includes(searchTerm.toLowerCase()) &&
        !selectedStudents.find(sel => sel.id === s.id)
    );

    const handleAddStudent = (student) => {
        setSelectedStudents([...selectedStudents, student]);
        setSearchTerm('');
        setShowDropdown(false);
    };

    const handleRemoveStudent = (id) => {
        setSelectedStudents(selectedStudents.filter(s => s.id !== id));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedStudents.length === 0) {
            alert("Musisz wybrać przynajmniej jedno dziecko!");
            return;
        }
        onSubmit({
            name, surname, gender, birthDate,
            studentIds: selectedStudents.map(s => s.id)
        });
    };

    return (
        <form onSubmit={handleSubmit} style={styles.form}>
            <input type="text" placeholder="Imię" value={name} onChange={e => setName(e.target.value)} required />
            <input type="text" placeholder="Nazwisko" value={surname} onChange={e => setSurname(e.target.value)} required />
            <select value={gender} onChange={e => setGender(e.target.value)}>
                <option value="Male">Mężczyzna</option>
                <option value="Female">Kobieta</option>
            </select>
            <input type="date" value={birthDate} onChange={e => setBirthDate(e.target.value)} required />

            <div style={styles.searchContainer}>
                <label>Wyszukaj i dodaj dziecko:</label>
                <input
                    type="text"
                    placeholder="Wpisz imię lub nazwisko..."
                    value={searchTerm}
                    onChange={(e) => {setSearchTerm(e.target.value); setShowDropdown(true);}}
                    onFocus={() => setShowDropdown(true)}
                />

                {showDropdown && searchTerm && (
                    <div style={styles.dropdown}>
                        {filteredStudents.map(s => (
                            <div key={s.id} style={styles.option} onClick={() => handleAddStudent(s)}>
                                {s.name} {s.surname} (ID: {s.id})
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div style={styles.selectedList}>
                {selectedStudents.map(s => (
                    <div key={s.id} style={styles.tag}>
                        {s.name} {s.surname}
                        <button type="button" onClick={() => handleRemoveStudent(s.id)} style={styles.removeBtn}>x</button>
                    </div>
                ))}
            </div>

            <div style={styles.actions}>
                <button type="submit" style={styles.saveBtn}>Zapisz Rodzica</button>
                <button type="button" onClick={onCancel}>Anuluj</button>
            </div>
        </form>
    );
};

const styles = {
    form: { display: 'flex', flexDirection: 'column', gap: '10px', padding: '20px' },
    searchContainer: { position: 'relative' },
    dropdown: {
        position: 'absolute',
        width: '100%',
        maxHeight: '150px',
        overflowY: 'auto',
        backgroundColor: 'white',
        border: '1px solid #ccc',
        zIndex: 1000
    },
    option: { padding: '8px', cursor: 'pointer', borderBottom: '1px solid #eee' },
    selectedList: { display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' },
    tag: { backgroundColor: '#e1f5fe', padding: '5px 10px', borderRadius: '15px', display: 'flex', alignItems: 'center' },
    removeBtn: { marginLeft: '8px', border: 'none', background: 'none', cursor: 'pointer', color: 'red', fontWeight: 'bold' },
    saveBtn: { backgroundColor: '#28a745', color: 'white', padding: '10px', border: 'none', cursor: 'pointer' }
};

export default ParentForm;