import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StudentDetail from './components/StudentDetails';

function App() {
  return (
    <div className="App">
      <h1>Dziennik elektroniczny</h1>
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
