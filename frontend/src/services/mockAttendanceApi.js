// Mapowanie ID Studenta -> Dane obecności
const MOCK_ATTENDANCE_MAP = {
    // --- DANE DLA STUDENTA ID 1 (Twoje obecne dane) ---
    '1': {
        stats: {
            totalClasses: 100,
            presences: 94,
            absences: 4,
            lateArrivals: 2,
            excusedAbsences: 3,
        },
        history: [
            // Przykładowe historyczne dane dla ID 1...
            { id: 1, date: '2025-10-01', subjectName: 'Matematyka', type: 'ABSENCE', isExcused: true, notes: 'Wizyta lekarska' },
            { id: 2, date: '2025-11-01', subjectName: 'Fizyka', type: 'ABSENCE', isExcused: false, notes: 'Nieusprawiedliwiona' },
            // ...
        ],
    },

    // --- DANE DLA STUDENTA ID 2 (Nowy student) ---
    '2': {
        stats: {
            totalClasses: 120,
            presences: 115,
            absences: 5,
            lateArrivals: 0, // Bez spóźnień
            excusedAbsences: 5, // Wszystkie nieobecności usprawiedliwione
        },
        history: [
            // Dane historyczne dla ID 2
            { id: 10, date: '2025-09-10', subjectName: 'Język Angielski', type: 'ABSENCE', isExcused: true, notes: 'Turniej sportowy' },
            { id: 11, date: '2025-10-25', subjectName: 'Matematyka', type: 'ABSENCE', isExcused: true, notes: 'Wizyta u dentysty' },
        ],
    },
    
    // --- DANE DLA STUDENTA ID 3 (Trzeci student) ---
    '3': {
        stats: {
            totalClasses: 90,
            presences: 75,
            absences: 10,
            lateArrivals: 5,
            excusedAbsences: 2, // Dużo nieusprawiedliwionych
        },
        history: [
            // Dane historyczne dla ID 3
            { id: 20, date: '2025-11-05', subjectName: 'Chemia', type: 'LATE', isExcused: false, notes: 'Spóźnienie o 10 minut' },
            { id: 21, date: '2025-11-15', subjectName: 'Fizyka', type: 'ABSENCE', isExcused: false, notes: 'Nieusprawiedliwiona' },
        ],
    },
};


/**
 * @function fetchStudentAttendance
 * @description Symuluje asynchroniczne pobieranie danych obecności.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Object>} Obiekt z danymi statystyk i historii.
 */
export const fetchStudentAttendance = (studentId) => {
    // Ważne: Konwertujemy studentId na string, ponieważ klucze obiektów są stringami.
    const idKey = String(studentId);
    
    return new Promise((resolve) => {
        setTimeout(() => {
            // Wyszukujemy dane po kluczu w mapie
            const studentData = MOCK_ATTENDANCE_MAP[idKey];
            
            if (studentData) {
                resolve(studentData);
            } else {
                // Zwracamy puste dane dla nieznanego studenta
                resolve({ 
                    stats: { totalClasses: 0, presences: 0, absences: 0, lateArrivals: 0, excusedAbsences: 0 }, 
                    history: [] 
                });
            }
        }, 500);
    });
};