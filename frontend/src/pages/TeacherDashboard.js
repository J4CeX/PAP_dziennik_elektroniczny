import React from 'react';
import { useAuth } from '../context/AuthContext';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Panel Nauczyciela (ID: {user.id})</h1>
        <button onClick={logout} style={{ padding: '10px', cursor: 'pointer' }}>Wyloguj</button>
      </header>
      <hr />
      <div style={{ marginTop: '20px' }}>
        <h3>Witaj, Nauczycielu!</h3>
        <p>Tu powstanie system zarządzania klasami i wystawiania ocen.</p>
        <ul>
          <li>Moje Klasy</li>
          <li>Wystaw Oceny</li>
          <li>Uwagi do uczniów</li>
        </ul>
      </div>
    </div>
  );
};

export default TeacherDashboard;