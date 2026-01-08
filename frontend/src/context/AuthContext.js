import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);
// AuthContext.js
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 

  // Dodajemy groupId jako trzeci parametr
  const login = (id, role, groupId = null) => {
    setUser({ id, role, groupId });
    console.log(`Zalogowano: ${role} o ID: ${id}, Grupa: ${groupId}`);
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
