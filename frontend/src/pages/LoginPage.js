import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [inputStudentId, setInputStudentId] = useState('');
  const { login } = useAuth(); // Pobieramy funkcję logowania z Contextu

  const handleLogin = (e) => {
    e.preventDefault();
    
    const id = parseInt(inputStudentId, 10);
    
    if (isNaN(id) || id <= 0) {
        alert("Proszę wpisać prawidłowy ID studenta (liczbę).");
        return;
    }

    // Wywołujemy funkcję login z AuthContext, przekazując ID.
    // To spowoduje zmianę studentId w Context, co automatycznie przełączy widok w App.js!
    login(id);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.header}>Panel Studenta - Logowanie</h1>
        <p style={styles.info}>Wprowadź ID studenta, aby uzyskać dostęp do panelu.</p>
        
        <form onSubmit={handleLogin} style={styles.form}>
            <input
                type="text"
                value={inputStudentId}
                onChange={(e) => setInputStudentId(e.target.value)}
                placeholder="Wpisz ID Studenta (np. 1)"
                required
                style={styles.input}
            />
            <button type="submit" style={styles.button}>
                Zaloguj
            </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f0f2f5',
    },
    card: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center',
    },
    header: {
        color: '#007bff',
        marginBottom: '10px',
    },
    info: {
        color: '#6c757d',
        marginBottom: '25px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
    },
    input: {
        padding: '12px',
        borderRadius: '5px',
        border: '1px solid #ced4da',
        fontSize: '1em',
    },
    button: {
        padding: '12px',
        borderRadius: '5px',
        border: 'none',
        backgroundColor: '#28a745',
        color: 'white',
        fontSize: '1.1em',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
    }
};

export default LoginPage;