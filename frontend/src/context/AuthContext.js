import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // Przechowujemy obiekt: { id: 1, role: 'student' } lub { id: 1, role: 'teacher' }
  const [user, setUser] = useState(null); 

  const login = (id, role) => {
    setUser({ id, role });
    console.log(`Zalogowano: ${role} o ID: ${id}`);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};