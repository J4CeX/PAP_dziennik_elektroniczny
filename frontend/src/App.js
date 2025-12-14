import React from 'react';
import StudentDashboard from './pages/StudentDashboard';
import LoginPage from './pages/LoginPage'; // Będziemy go zaraz tworzyć
import { AuthProvider, useAuth } from './context/AuthContext'; // <-- NOWY IMPORT

// NOWY Komponent: Kontener, który decyduje co wyświetlić
const AppContent = () => {
  const { studentId } = useAuth(); // Pobieramy stan studentId z Contextu

  return (
    <div className="App" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* LOGIKA WARUNKOWEGO RENDEROWANIA: 
        Jeśli studentId JEST ustawione, wyświetlamy Dashboard.
        W przeciwnym razie wyświetlamy Stronę Logowania.
      */}
      {studentId ? <StudentDashboard /> : <LoginPage />}
    </div>
  );
};

// GŁÓWNY Komponent: Zawiera Providera
function App() {
  return (
    // Całą aplikację opakowujemy w AuthProvider
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;