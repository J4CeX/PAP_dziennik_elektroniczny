import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentService } from '../services/api'; // Zaimportuj serwis

const LoginPage = () => {
  const [studentId, setStudentId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const { login } = useAuth();

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    const id = parseInt(studentId, 10);
    if (isNaN(id) || id <= 0) return alert("Wpisz poprawne ID");

    try {
      // Pobieramy dane studenta z bazy, aby poznać jego groupId
      const response = await studentService.getAll(); // Zakładam, że filtrujesz to potem lub masz endpoint getById
      // Jeśli masz endpoint getById (zalecane):
      // const res = await api.get(`/students/${id}`);
      // const studentData = res.data;

      // Szukamy studenta o podanym ID w liście (uproszczenie, jeśli nie masz getById)
      const studentData = response.data.find(s => s.id === id);

      if (studentData) {
        // Przekazujemy ID, rolę ORAZ groupId do AuthContext
        login(id, 'student', studentData.group?.id);
      } else {
        alert("Nie znaleziono ucznia o takim ID");
      }
    } catch (err) {
      console.error("Błąd logowania:", err);
      alert("Błąd połączenia z bazą danych.");
    }
  };

  const handleTeacherLogin = (e) => {
    e.preventDefault();
    const id = parseInt(teacherId, 10);
    // Nauczyciel nie potrzebuje groupId do planu (on ma własny widok), więc przesyłamy null
    if (!isNaN(id) && id > 0) login(id, 'teacher', null);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    login(null, 'admin', null);
  };

  return (
    <div style={styles.container}>
      <div style={styles.adminCorner}>
        <button onClick={handleAdminLogin} style={styles.adminButton}>Zaloguj jako Administrator</button>
      </div>
      {/* Sekcja Studenta */}
      <div style={styles.card}>
        <h2 style={styles.header}>Uczeń</h2>
        <form onSubmit={handleStudentLogin} style={styles.form}>
          <input
            type="text"
            placeholder="ID Ucznia"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={{...styles.button, backgroundColor: '#28a745'}}>Zaloguj jako Uczeń</button>
        </form>
      </div>

      {/* Sekcja Nauczyciela */}
      <div style={{...styles.card, borderTop: '5px solid #007bff'}}>
        <h2 style={styles.header}>Nauczyciel</h2>
        <form onSubmit={handleTeacherLogin} style={styles.form}>
          <input
            type="text"
            placeholder="ID Nauczyciela"
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={{...styles.button, backgroundColor: '#007bff'}}>Zaloguj jako Nauczyciel</button>
        </form>
      </div>
    </div>
  );
};

// Style (uproszczone dla czytelności)
const styles = {
  container: { position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', gap: '20px', backgroundColor: '#f0f2f5' },
  card: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '300px', textAlign: 'center' },
  header: { marginBottom: '20px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #ddd' },
  button: { padding: '10px', borderRadius: '5px', border: 'none', color: 'white', cursor: 'pointer' }
  ,
  adminCorner: { position: 'absolute', top: '18px', right: '18px' },
  adminButton: { padding: '8px 12px', borderRadius: '6px', border: 'none', backgroundColor: '#6c757d', color: 'white', cursor: 'pointer', fontSize: '0.9em' }
};

export default LoginPage;