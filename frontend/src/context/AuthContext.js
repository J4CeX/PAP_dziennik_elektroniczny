import React, { createContext, useContext, useState } from 'react';

// 1. Tworzymy Context
const AuthContext = createContext(null);

/**
 * Hook do używania stanu autoryzacji w dowolnym komponencie.
 * @returns {{studentId: number|null, login: (function(*): void), logout: (function(): void)}}
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth musi być użyty wewnątrz AuthProvider');
  }
  return context;
};

/**
 * Komponent Providera, który opakuje całą aplikację.
 * Przechowuje stan studentId i udostępnia funkcje do jego zmiany.
 */
export const AuthProvider = ({ children }) => {
  // studentId: null oznacza wylogowanego użytkownika
  const [studentId, setStudentId] = useState(null); 
  
  // Funkcja logowania: przyjmuje ID i ustawia stan
  const login = (id) => {
    // W przyszłości tutaj będzie walidacja z backendem
    if (id) {
      setStudentId(id);
      console.log(`Student o ID: ${id} zalogowany.`);
    }
  };

  // Funkcja wylogowania
  const logout = () => {
    setStudentId(null);
    console.log('Użytkownik wylogowany.');
  };

  // Wartość udostępniana przez Context
  const value = {
    studentId, // ID zalogowanego studenta (lub null)
    login,     // funkcja do logowania
    logout,    // funkcja do wylogowania (na przyszłość)
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};