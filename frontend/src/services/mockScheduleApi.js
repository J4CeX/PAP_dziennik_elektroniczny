// Przykładowe dane planu lekcji dla Studenta ID 1.
// Dane są posortowane chronologicznie w tygodniu.
const MOCK_SCHEDULE_DATA = [
    // --- Poniedziałek ---
    { id: 1, subjectName: 'Język Polski', dayOfWeek: 'Poniedziałek', startTime: '08:00', endTime: '08:45', teacher: 'Anna Kowalska', room: '101' },
    { id: 2, subjectName: 'Matematyka', dayOfWeek: 'Poniedziałek', startTime: '08:55', endTime: '09:40', teacher: 'Piotr Nowak', room: '205' },
    // --- Wtorek ---
    { id: 3, subjectName: 'Historia', dayOfWeek: 'Wtorek', startTime: '09:50', endTime: '10:35', teacher: 'Ewa Zielińska', room: '110' },
    { id: 4, subjectName: 'Wychowanie Fizyczne', dayOfWeek: 'Wtorek', startTime: '10:55', endTime: '11:40', teacher: 'Marek Lato', room: 'Hala A' },
    // --- Środa ---
    { id: 5, subjectName: 'Informatyka', dayOfWeek: 'Środa', startTime: '11:50', endTime: '12:35', teacher: 'Anna Kowalska', room: 'Lab C' },
    // --- Czwartek ---
    { id: 6, subjectName: 'Fizyka', dayOfWeek: 'Czwartek', startTime: '08:00', endTime: '08:45', teacher: 'Piotr Nowak', room: '205' },
    // --- Piątek ---
    { id: 7, subjectName: 'Język Angielski', dayOfWeek: 'Piątek', startTime: '09:50', endTime: '10:35', teacher: 'Tomasz Lis', room: '101' },
];

/**
 * @function fetchStudentSchedule
 * @description Symuluje asynchroniczne pobieranie planu lekcji studenta.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Array>} Tablica obiektów planu lekcji.
 */
export const fetchStudentSchedule = (studentId) => {
    // Symulacja opóźnienia sieciowego (np. 400 ms)
    return new Promise((resolve) => {
        setTimeout(() => {
            if (studentId === 1) {
                // Zwracamy posortowane dane
                resolve(MOCK_SCHEDULE_DATA);
            } else {
                resolve([]); // Pusty plan, jeśli student nieznany
            }
        }, 400);
    });
};