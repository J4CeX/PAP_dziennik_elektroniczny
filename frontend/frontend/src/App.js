import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StudentDetail from './components/StudentDetails';
import StudentList from './components/StudentList';

function App() {
  return (
    <Router>
      <div className="container mt-3">
          <Routes>
            <Route path="/students" element={<StudentList />} />
            <Route path="/students/:id" element={<StudentDetail />} />
          </Routes>
        </div>
      <div className="App">
        <header className="App-header">
          <p>
            Dziennik Elektroniczny
          </p>
        </header>
      </div>
    </Router>
  );
}

export default App;
