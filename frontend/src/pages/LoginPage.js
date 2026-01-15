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
    if (!email || !password) return;

    setIsLoading(true);
    try {
      const response = await userService.login({ email, password });
      login(response.data);
    } catch (err) {
      console.error("Błąd logowania:", err);
      const errorMsg = err.response?.status === 401 
        ? "Nieprawidłowe dane uwierzytelniające" 
        : "Brak odpowiedzi ze strony serwera";
      showError("Dostęp zabroniony", errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundBlob}></div>
      
      <div style={styles.contentWrapper}>
        
        <div style={styles.leftSection}>
          <div style={styles.glassCard}>
            <div style={styles.header}>
              <h2 style={styles.title}>Panel Logowania</h2>
              <p style={styles.subtitle}>Wprowadź dane, aby kontynuować</p>
            </div>

            <form onSubmit={handleLogin} style={styles.form}>
              <div style={styles.inputWrapper}>
                <input
                  type="email"
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.inputWrapper}>
                <input
                  type="password"
                  placeholder="Hasło"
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
                  opacity: isLoading ? 0.7 : 1,
                  transform: isLoading ? 'scale(0.98)' : 'scale(1)'
                }}
                disabled={isLoading}
              >
                {isLoading ? "Przetwarzanie..." : "Zaloguj systemowo"}
              </button>
            </form>
          </div>
        </div>

        <div style={styles.rightSection}>
          <div style={styles.welcomeContainer}>
            <h1 style={styles.welcomeText}>
              Witamy w <br />
              <span style={styles.gradientText}>Dzienniku Elektronicznym</span>
            </h1>
            <div style={styles.projectInfo}>
              <p style={styles.projectType}>Projekt: Programowanie Aplikacyjne</p>
              <div style={styles.divider}></div>
              <div style={styles.authors}>
                <p>Stanisław Liszewski
                Jacek Kozakowski
                Zuzanna Dąbrowska</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <footer style={styles.pageFooter}>
        &copy; 2026 Projekt PAP. Wszystkie prawa zastrzeżone.
      </footer>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0c', 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: '#ffffff',
    overflow: 'hidden',
    position: 'relative'
  },
  backgroundBlob: {
    position: 'absolute',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(111, 66, 193, 0.15) 0%, rgba(10, 10, 12, 0) 70%)',
    top: '-100px',
    right: '-100px',
    zIndex: 0
  },
  contentWrapper: {
    width: '100%',
    maxWidth: '1200px',
    display: 'flex',
    flexDirection: 'row',
    zIndex: 1,
    padding: '0 40px',
    alignItems: 'center'
  },
  leftSection: {
    flex: '1',
    display: 'flex',
    justifyContent: 'flex-start'
  },
  glassCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    padding: '50px 40px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
  },
  header: { marginBottom: '40px' },
  title: { fontSize: '2rem', fontWeight: '700', margin: '0 0 10px 0', letterSpacing: '-0.5px' },
  subtitle: { color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.95rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputWrapper: { position: 'relative' },
  input: {
    width: '100%',
    padding: '16px 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box'
  },
  button: {
    marginTop: '10px',
    padding: '16px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#6f42c1',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 20px -5px rgba(111, 66, 193, 0.4)'
  },
  rightSection: {
    flex: '1.2',
    paddingLeft: '80px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  welcomeContainer: { maxWidth: '600px' },
  welcomeText: {
    fontSize: '4.5rem',
    fontWeight: '900',
    lineHeight: '1.1',
    margin: 0,
    letterSpacing: '-2px'
  },
  gradientText: {
    background: 'linear-gradient(90deg, #6f42c1 0%, #a259ff 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  projectInfo: { marginTop: '40px' },
  projectType: { 
    fontSize: '1.2rem', 
    color: 'rgba(255, 255, 255, 0.8)', 
    fontWeight: '500',
    margin: '0 0 20px 0'
  },
  divider: {
    width: '60px',
    height: '4px',
    backgroundColor: '#6f42c1',
    marginBottom: '25px'
  },
  authors: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: '0.95rem',
    color: 'rgba(255, 255, 255, 0.4)',
    letterSpacing: '0.5px'
  },
  pageFooter: {
    position: 'absolute',
    bottom: '30px',
    left: '40px',
    fontSize: '0.8rem',
    color: 'rgba(255, 255, 255, 0.2)'
  }
};

export default LoginPage;