import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StudentDetail from './components/StudentDetails';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Dziennik Elektroniczny !!!
        </p>
      </header>
      <Router>
        <div className="container mt-3">
          <Routes>
            <Route path="/students/:id" element={<StudentDetail />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
