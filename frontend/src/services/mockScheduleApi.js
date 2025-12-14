// Mapa ID Studenta -> Tablica planu lekcji
const MOCK_SCHEDULE_MAP = {
    // --- DANE DLA STUDENTA ID 1 (Stanisław Kowalski - Pełny plan) ---
    '1': [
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
    ],

    // --- DANE DLA STUDENTA ID 2 (Anna Nowak - Plan z blokami) ---
    '2': [
        // --- Poniedziałek ---
        { id: 10, subjectName: 'Język Angielski', dayOfWeek: 'Poniedziałek', startTime: '09:50', endTime: '11:40', teacher: 'Tomasz Lis', room: '105' }, // 2 lekcje pod rząd
        // --- Wtorek ---
        { id: 11, subjectName: 'Biologia', dayOfWeek: 'Wtorek', startTime: '08:00', endTime: '08:45', teacher: 'Marta Kaliska', room: '302' },
        { id: 12, subjectName: 'Chemia', dayOfWeek: 'Wtorek', startTime: '08:55', endTime: '09:40', teacher: 'Jan Wiśniewski', room: '303' },
        // --- Środa ---
        { id: 13, subjectName: 'Matematyka', dayOfWeek: 'Środa', startTime: '13:00', endTime: '13:45', teacher: 'Piotr Nowak', room: '205' },
    ],

    // --- DANE DLA STUDENTA ID 3 (Michał Zieliński - Krótki plan) ---
    '3': [
        // --- Wtorek ---
        { id: 20, subjectName: 'Historia', dayOfWeek: 'Wtorek', startTime: '10:55', endTime: '11:40', teacher: 'Ewa Zielińska', room: '110' },
        // --- Środa ---
        { id: 21, subjectName: 'Fizyka', dayOfWeek: 'Środa', startTime: '08:00', endTime: '08:45', teacher: 'Piotr Nowak', room: '205' },
        { id: 22, subjectName: 'W-F', dayOfWeek: 'Środa', startTime: '08:55', endTime: '09:40', teacher: 'Marek Lato', room: 'Hala A' },
        // --- Czwartek ---
        { id: 23, subjectName: 'Język Polski', dayOfWeek: 'Czwartek', startTime: '11:50', endTime: '12:35', teacher: 'Anna Kowalska', room: '101' },
    ],
};

/**
 * @function fetchStudentSchedule
 * @description Symuluje asynchroniczne pobieranie planu lekcji studenta z mapy.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Array>} Tablica obiektów planu lekcji lub pusta tablica.
 */
export const fetchStudentSchedule = (studentId) => {
    const idKey = String(studentId); // Konwersja na string do wyszukiwania w mapie
    
    return new Promise((resolve) => {
        setTimeout(() => {
            // Zwracamy dane z mapy lub pustą tablicę, jeśli ID nie istnieje
            const studentSchedule = MOCK_SCHEDULE_MAP[idKey] || [];
            resolve(studentSchedule);
        }, 400);
    });
};