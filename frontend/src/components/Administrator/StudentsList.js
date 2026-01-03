import React from 'react';

const getField = (obj, ...keys) => {
  for (const k of keys) if (obj[k] !== undefined) return obj[k];
  return '';
};

const StudentsList = ({ groups }) => {
  return (
    <div>
      {groups.map(({ className, students }) => (
        <section key={className} style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 8 }}>{className}</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
                  <th style={{ padding: '8px' }}>ID</th>
                  <th style={{ padding: '8px' }}>Imię</th>
                  <th style={{ padding: '8px' }}>Nazwisko</th>
                  <th style={{ padding: '8px' }}>Data urodzenia</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={getField(s, 'id', 'studentId', 'student_id')} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '8px' }}>{getField(s, 'id', 'studentId', 'student_id')}</td>
                    <td style={{ padding: '8px' }}>{getField(s, 'firstName', 'first_name', 'name')}</td>
                    <td style={{ padding: '8px' }}>{getField(s, 'lastName', 'last_name', 'surname')}</td>
                    <td style={{ padding: '8px' }}>{getField(s, 'birthDate', 'dateOfBirth', 'date_of_birth') || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};

export default StudentsList;
