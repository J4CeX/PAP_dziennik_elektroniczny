// Symulacja danych ocen dla przykładowego studenta (ID 1)
const MOCK_GRADES_DATA = {
  studentId: 1,
  subjects: [
    {
      id: 1,
      name: 'Matematyka',
      grades: [
        { id: 101, value: '5', weight: 3, category: 'Sprawdzian', date: '2025-10-05' },
        { id: 102, value: '4+', weight: 1, category: 'Aktywność', date: '2025-10-10' },
        { id: 103, value: '2', weight: 2, category: 'Kartkówka', date: '2025-10-15' },
        { id: 104, value: '6', weight: 3, category: 'Sprawdzian', date: '2025-11-01' },
      ],
    },
    {
      id: 2,
      name: 'Język Polski',
      grades: [
        { id: 201, value: '4', weight: 2, category: 'Wypracowanie', date: '2025-09-20' },
        { id: 202, value: '5-', weight: 1, category: 'Czytanie', date: '2025-10-01' },
      ],
    },
    {
      id: 3,
      name: 'Historia',
      grades: [
        { id: 301, value: '5', weight: 1, category: 'Odpowiedź ustna', date: '2025-11-10' },
      ],
    },
  ],
};

/**
 * @function fetchStudentGrades
 * @description Symuluje asynchroniczne pobieranie ocen studenta z API.
 * @param {number} studentId - ID studenta, którego oceny chcemy pobrać.
 * @returns {Promise<Object>} Obiekt z danymi ocen lub błędem.
 */
export const fetchStudentGrades = (studentId) => {
  // Symulacja opóźnienia sieciowego (np. 500 ms)
  return new Promise((resolve) => {
    setTimeout(() => {
      // W prawdziwej aplikacji sprawdzalibyśmy studentId
      if (studentId === 1) {
        resolve(MOCK_GRADES_DATA);
      } else {
        // Symulacja błędu, gdyby student nie istniał
        resolve({ error: 'Student not found', subjects: [] });
      }
    }, 500);
  });
};