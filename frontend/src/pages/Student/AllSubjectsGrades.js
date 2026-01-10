import React from 'react';
import SubjectTable from '../../components/Student/SubjectTable'; 

const AllSubjectsGrades = ({ subjects }) => {
  if (!subjects || subjects.length === 0) {
    return <p>Brak przedmiotów lub ocen do wyświetlenia.</p>;
  }

  return (
    <div>
      {subjects.map((subject) => (
        <SubjectTable 
          key={subject.name} 
          subject={subject} 
        />
      ))}
    </div>
  );
};

export default AllSubjectsGrades;