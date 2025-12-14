import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StudentDetail from './components/StudentDetails';
import StudentList from './components/StudentList';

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
            <Route path="/students" element={<StudentList />} />
            <Route path="/students/:id" element={<StudentDetail />} />
          </Routes>
        </div>
    </Router>
  </div>
  );
}

export default App;
