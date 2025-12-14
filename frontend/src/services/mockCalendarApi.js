const MOCK_CALENDAR_DATA = [
    // --- Dzisiejsze (2025-12-14) ---
    { id: 10, date: '2025-12-14', subjectName: 'Język Polski', type: 'Kartkówka', description: 'Ostatni wiersz', teacher: 'Anna Kowalska' },

    // --- Nadchodzące (w najbliższych 7 dniach) ---
    { id: 1, date: '2025-12-16', subjectName: 'Matematyka', type: 'Sprawdzian', description: 'Funkcje kwadratowe', teacher: 'Piotr Nowak' },
    { id: 2, date: '2025-12-20', subjectName: 'Historia', type: 'Egzamin', description: 'Historia XX wieku', teacher: 'Ewa Zielińska' },

    // --- Przyszłe (dalej niż 7 dni) ---
    { id: 3, date: '2026-01-05', subjectName: 'Informatyka', type: 'Projekt', description: 'Prezentacja systemu', teacher: 'Piotr Nowak' },
    { id: 4, date: '2026-01-15', subjectName: 'Biologia', type: 'Sprawdzian', description: 'Genetyka', teacher: 'Marta Kaliska' },

    // --- Przeszłe ---
    { id: 5, date: '2025-12-01', subjectName: 'Fizyka', type: 'Kartkówka', description: 'Zasady dynamiki', teacher: 'Marta Kaliska' },
    { id: 6, date: '2025-11-25', subjectName: 'Chemia', type: 'Sprawdzian', description: 'Reakcje chemiczne', teacher: 'Jan Wiśniewski' },
];

/**
 * @function fetchStudentEvents
 * @description Symuluje asynchroniczne pobieranie wydarzeń dla studenta.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Array>} Tablica obiektów wydarzeń.
 */
export const fetchStudentEvents = (studentId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (studentId === 1) {
                resolve(MOCK_CALENDAR_DATA);
            } else {
                resolve([]);
            }
        }, 500);
    });
};