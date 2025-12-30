import React from 'react';
import SubjectTable from '../../components/Student/SubjectTable';

// Komponent wyświetlający wszystkie oceny, iteruje po przedmiotach
const AllSubjectsGrades = ({ subjects }) => {
  if (!subjects || subjects.length === 0) {
    return <p>Brak przedmiotów lub ocen do wyświetlenia.</p>;
  }

  return (
    <div>
      {/* Mapowanie: Iterujemy przez każdy przedmiot w tablicy 'subjects'
        Dla każdego przedmiotu renderujemy komponent SubjectTable, 
        przekazując cały obiekt przedmiotu jako prop.
      */}
      {subjects.map((subject) => (
        <SubjectTable 
          key={subject.id} 
          subject={subject} 
        />
      ))}
    </div>
  );
};

export default AllSubjectsGrades;