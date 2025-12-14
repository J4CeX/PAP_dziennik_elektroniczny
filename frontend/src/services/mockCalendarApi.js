// Mapa ID Studenta -> Tablica wydarzeń kalendarza
const MOCK_CALENDAR_MAP = {
    // --- DANE DLA STUDENTA ID 1 (Stanisław Kowalski) ---
    '1': [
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
    ],

    // --- DANE DLA STUDENTA ID 2 (Anna Nowak) ---
    '2': [
        // --- Dzisiejsze (2025-12-14) ---
        { id: 20, date: '2025-12-14', subjectName: 'Język Angielski', type: 'Sprawdzian', description: 'Czasy Present Perfect', teacher: 'Tomasz Lis' },
        
        // --- Nadchodzące (w najbliższych 7 dniach) ---
        { id: 21, date: '2025-12-15', subjectName: 'Fizyka', type: 'Egzamin', description: 'Optyka', teacher: 'Piotr Nowak' },
        
        // --- Przyszłe (dalej niż 7 dni) ---
        { id: 22, date: '2026-02-10', subjectName: 'Matematyka', type: 'Egzamin', description: 'Całoroczny', teacher: 'Piotr Nowak' },
        
        // --- Przeszłe ---
        { id: 23, date: '2025-11-01', subjectName: 'Biologia', type: 'Kartkówka', description: 'Budowa komórki', teacher: 'Marta Kaliska' },
    ],

    // --- DANE DLA STUDENTA ID 3 (Michał Zieliński) ---
    '3': [
        // --- Nadchodzące (w najbliższych 7 dniach) ---
        { id: 30, date: '2025-12-17', subjectName: 'Chemia', type: 'Kartkówka', description: 'Kwasy i zasady', teacher: 'Jan Wiśniewski' },
        { id: 31, date: '2025-12-21', subjectName: 'Wychowanie Fizyczne', type: 'Sprawdzian', description: 'Zaliczenie pływania', teacher: 'Marek Lato' },

        // --- Przeszłe ---
        { id: 32, date: '2025-10-10', subjectName: 'Język Polski', type: 'Wypracowanie', description: 'Lektura', teacher: 'Anna Kowalska' },
    ],
};

/**
 * @function fetchStudentEvents
 * @description Symuluje asynchroniczne pobieranie wydarzeń dla studenta z mapy.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Array>} Tablica obiektów wydarzeń lub pusta tablica.
 */
export const fetchStudentEvents = (studentId) => {
    // Konwertujemy ID na string, aby pasowało do kluczy mapy
    const idKey = String(studentId);
    
    return new Promise((resolve) => {
        setTimeout(() => {
            // Zwracamy dane z mapy lub pustą tablicę, jeśli ID nie istnieje
            const studentData = MOCK_CALENDAR_MAP[idKey];
            
            if (studentData) {
                resolve(studentData);
            } else {
                resolve([]);
            }
        }, 500);
    });
};