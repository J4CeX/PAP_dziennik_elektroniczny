import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/api'; 
import { useNotification } from '../context/NotificationContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { showError } = useNotification();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Wprowadź e-mail oraz hasło");

    setIsLoading(true);
    try {
      const response = await userService.login({ email, password });
      
      login(response.data);
      
    } catch (err) {
      console.error("Błąd logowania:", err);
      const errorMsg = err.response?.status === 401 
        ? "Błędny e-mail lub hasło" 
        : "Błąd połączenia z serwerem";
      showError("Błąd logowania", errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    login({ personId: null, role: 'admin', email: 'admin@pap.com', userId: 0 });
  };

  return (
    <div style={styles.container}>
      <div style={styles.adminCorner}>
        <button onClick={handleAdminLogin} style={styles.adminButton}>
          Panel Administratora (Demo)
        </button>
      </div>

      <div style={styles.card}>
        <div style={styles.logoSection}>
          <h1 style={styles.mainTitle}>Dziennik PAP</h1>
          <p style={styles.subtitle}>Zaloguj się do swojego konta</p>
        </div>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Adres E-mail</label>
            <input
              type="email"
              placeholder="np. anowak@pap.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Hasło</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <button 
            type="submit" 
            style={{
              ...styles.button, 
              backgroundColor: isLoading ? '#ccc' : '#6f42c1',
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
            disabled={isLoading}
          >
            {isLoading ? "Logowanie..." : "Zaloguj się"}
          </button>
        </form>
        
      </div>
    </div>
  );
};

const styles = {
  container: { 
    position: 'relative', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '100vh', 
    backgroundColor: '#f0f2f5',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
  },
  card: { 
    backgroundColor: 'white', 
    padding: '40px', 
    borderRadius: '15px', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
    width: '100%',
    maxWidth: '400px', 
    textAlign: 'center' 
  },
  logoSection: { marginBottom: '30px' },
  mainTitle: { margin: '0', color: '#6f42c1', fontSize: '2rem' },
  subtitle: { margin: '5px 0 0 0', color: '#666' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '0.9rem', fontWeight: '600', color: '#444' },
  input: { 
    padding: '12px', 
    borderRadius: '8px', 
    border: '1px solid #ddd', 
    fontSize: '1rem',
    outlineColor: '#6f42c1'
  },
  button: { 
    padding: '14px', 
    borderRadius: '8px', 
    border: 'none', 
    color: 'white', 
    fontSize: '1rem', 
    fontWeight: 'bold',
    transition: '0.3s background-color'
  },
  footer: { marginTop: '20px' },
  adminCorner: { position: 'absolute', top: '20px', right: '20px' },
  adminButton: { 
    padding: '8px 16px', 
    borderRadius: '20px', 
    border: '1px solid #ccc', 
    backgroundColor: 'white', 
    color: '#666', 
    cursor: 'pointer', 
    fontSize: '0.85em',
    transition: '0.3s all'
  }
};

export default LoginPage;