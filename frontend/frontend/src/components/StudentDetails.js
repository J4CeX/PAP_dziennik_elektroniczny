import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {studentService} from "../services/api";

const StudentDetail = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    studentService
      .getById(id) // studentService już wie, że ma się odwołać do /api/students/{id}
      .then((response) => {
        setStudent(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err); // Ważne, aby zobaczyć szczegóły błędu
        setError("Error fetching student data: " + (err.message || "Unknown error"));
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading student details...</p>;
  if (error) return <p>{error}</p>;
  if (!student) return <p>No student found.</p>;

  return (
    <div>
      <h2>Student Details</h2>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Surname:</strong> {student.surname}</p>
      <p><strong>Gender:</strong> {student.gender}</p>
      <p><strong>Birth Date:</strong> {student.birthDate}</p>
      <p><strong>Admission Date:</strong> {student.addmissionDate}</p>
      <p><strong>Group ID:</strong> {student.groupId}</p>
    </div>
  );
};

export default StudentDetail;