import React from 'react';
import SubjectTable from '../../components/Student/SubjectTable'; // Upewnij się, że ścieżka jest poprawna

const AllSubjectsGrades = ({ subjects }) => {
  if (!subjects || subjects.length === 0) {
    return <p>Brak przedmiotów lub ocen do wyświetlenia.</p>;
  }

  return (
    <div>
      {subjects.map((subject) => (
        <SubjectTable 
          // Używamy nazwy przedmiotu jako klucza, jeśli id nie jest dostępne wprost w mapie
          key={subject.name} 
          subject={subject} 
        />
      ))}
    </div>
  );
};

export default AllSubjectsGrades;