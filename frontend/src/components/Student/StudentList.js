// src/components/ProductList.js
import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/api';
import { Link } from 'react-router-dom';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await studentService.getAll();
        setStudents(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch students');
        setLoading(false);
        console.error(err);
      }
    };
    fetchStudents();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container mt-4">
      <h2>Students</h2>
      <Link to="/students/new" className="btn btn-primary mb-3">
        Add New Student
      </Link>
      <div className="row">
        {students.length === 0 ? (
          <p>No students found</p>
        ) : (
          students.map(student => (
            <div className="col-md-4 mb-3" key={student.id}>
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{student.surname}</h5>
                  <h5 className="card-subtitle">{student.name}</h5>
                  <p className="card-text">{student.gender}</p>
                  <p className="card-text">{student.birthDate}</p>
                  <p className="card-text">{student.admissionDate}</p>
                  <p className="card-text">
                    <strong>Group: ${student.groupId}</strong>
                  </p>
                  <Link to={`/students/${student.id}`} className="btn btn-info mr-2">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default StudentList;