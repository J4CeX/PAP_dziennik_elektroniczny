// Mapa ID Studenta -> Obiekt z danymi ocen
const MOCK_GRADES_MAP = {
  // --- DANE DLA STUDENTA ID 1 (Stanisław Kowalski) ---
  '1': {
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
  },

  // --- DANE DLA STUDENTA ID 2 (Anna Nowak) ---
  '2': {
    studentId: 2,
    subjects: [
      {
        id: 4,
        name: 'Język Angielski',
        grades: [
          { id: 401, value: '6', weight: 3, category: 'Test semestralny', date: '2025-12-05' },
          { id: 402, value: '5', weight: 1, category: 'Aktywność', date: '2025-11-15' },
        ],
      },
      {
        id: 5,
        name: 'Biologia',
        grades: [
          { id: 501, value: '4', weight: 2, category: 'Projekt', date: '2025-10-25' },
          { id: 502, value: '3', weight: 2, category: 'Kartkówka', date: '2025-11-05' },
        ],
      },
    ],
  },

  // --- DANE DLA STUDENTA ID 3 (Michał Zieliński) ---
  '3': {
    studentId: 3,
    subjects: [
      {
        id: 6,
        name: 'Chemia',
        grades: [
          { id: 601, value: '2', weight: 3, category: 'Sprawdzian', date: '2025-11-20' },
          { id: 602, value: '3', weight: 1, category: 'Praca domowa', date: '2025-12-01' },
          { id: 603, value: '5', weight: 1, category: 'Odpowiedź ustna', date: '2025-12-10' },
        ],
      },
      {
        id: 7,
        name: 'Wychowanie Fizyczne',
        grades: [
          { id: 701, value: '5', weight: 2, category: 'Sprawność', date: '2025-10-15' },
        ],
      },
    ],
  },
};

/**
 * @function fetchStudentGrades
 * @description Symuluje asynchroniczne pobieranie ocen studenta z API z mapy.
 * @param {number} studentId - ID studenta, którego oceny chcemy pobrać.
 * @returns {Promise<Object>} Obiekt z danymi ocen lub błędem.
 */
export const fetchStudentGrades = (studentId) => {
  const idKey = String(studentId); // Konwersja na string do wyszukiwania w mapie
  
  return new Promise((resolve) => {
    setTimeout(() => {
      // Wyszukujemy dane po kluczu
      const studentData = MOCK_GRADES_MAP[idKey];

      if (studentData) {
        resolve(studentData);
      } else {
        // Zwracamy pusty, ale poprawnie sformatowany obiekt dla nieznanego ID
        resolve({ studentId: studentId, subjects: [] });
      }
    }, 500);
  });
};