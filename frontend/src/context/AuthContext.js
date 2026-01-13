import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('dziennik_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData) => {
    const userState = {
      id: userData.personId, 
      role: userData.role.toLowerCase(), 
      email: userData.email,
      groupId: userData.groupId || null,
      internalUserId: userData.userId 
    };

    setUser(userState);
    localStorage.setItem('dziennik_user', JSON.stringify(userState));
    console.log("Zalogowano pomyślnie:", userState);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dziennik_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};