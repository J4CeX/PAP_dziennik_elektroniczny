// Przykładowe dane obecności dla Studenta ID 1
const MOCK_ATTENDANCE_DATA = {
    // Statystyki podsumowujące
    stats: {
        totalClasses: 100,      // Całkowita liczba odbytych lekcji
        presences: 94,          // Liczba obecności (94 lekcje)
        absences: 4,            // Liczba nieobecności (4 lekcje)
        lateArrivals: 2,        // Liczba spóźnień (2 lekcje)
        excusedAbsences: 3,     // Liczba nieobecności usprawiedliwionych
    },
    // Szczegółowa historia nieobecności/spóźnień
    history: [
        { id: 1, date: '2025-10-01', subjectName: 'Matematyka', type: 'ABSENCE', isExcused: true, notes: 'Wizyta lekarska' },
        { id: 2, date: '2025-10-05', subjectName: 'Język Polski', type: 'LATE', isExcused: false, notes: 'Spóźnienie o 5 minut' },
        { id: 3, date: '2025-10-15', subjectName: 'Historia', type: 'ABSENCE', isExcused: true, notes: 'Choroba' },
        { id: 4, date: '2025-11-01', subjectName: 'Fizyka', type: 'ABSENCE', isExcused: false, notes: 'Nieusprawiedliwiona' },
        { id: 5, date: '2025-11-10', subjectName: 'W-F', type: 'LATE', isExcused: false, notes: 'Spóźnienie o 2 minuty' },
        { id: 6, date: '2025-11-15', subjectName: 'Informatyka', type: 'ABSENCE', isExcused: true, notes: 'Sprawy rodzinne' },
    ],
};

/**
 * @function fetchStudentAttendance
 * @description Symuluje asynchroniczne pobieranie danych obecności.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Object>} Obiekt z danymi statystyk i historii.
 */
export const fetchStudentAttendance = (studentId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (studentId === 1) {
                resolve(MOCK_ATTENDANCE_DATA);
            } else {
                resolve({ stats: {}, history: [] });
            }
        }, 500);
    });
};