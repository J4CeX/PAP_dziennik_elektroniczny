import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StudentDetail from './components/StudentDetails';
import StudentDashboard from './pages/StudentDashboard';

function App() {
  return (
    <div className="App">
      <StudentDashboard/>
    </div>
  );
}

export default App;
