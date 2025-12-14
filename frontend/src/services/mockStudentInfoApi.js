// Mapa ID Studenta -> Obiekt danych personalnych
const MOCK_STUDENT_INFO_MAP = {
    // --- DANE DLA STUDENTA ID 1 (Jan Kowalski) ---
    '1': {
        studentId: 1,
        firstName: 'Jan',
        lastName: 'Kowalski',
        gender: 'Mężczyzna',
        dateOfBirth: '2005-08-15',
        admissionDate: '2020-09-01',
        groupId: '3B', 
    },

    // --- DANE DLA STUDENTA ID 2 (Anna Nowak) ---
    '2': {
        studentId: 2,
        firstName: 'Anna',
        lastName: 'Nowak',
        gender: 'Kobieta',
        dateOfBirth: '2006-03-20',
        admissionDate: '2021-09-01',
        groupId: '2A', 
    },
    
    // --- DANE DLA STUDENTA ID 3 (Michał Zieliński) ---
    '3': {
        studentId: 3,
        firstName: 'Michał',
        lastName: 'Zieliński',
        gender: 'Mężczyzna',
        dateOfBirth: '2004-11-10',
        admissionDate: '2019-09-01',
        groupId: '4C', 
    },
};

/**
 * @function fetchStudentInfo
 * @description Symuluje asynchroniczne pobieranie danych personalnych studenta z mapy.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Object|null>} Obiekt z danymi studenta lub null.
 */
export const fetchStudentInfo = (studentId) => {
    const idKey = String(studentId); // Konwersja na string do wyszukiwania w mapie
    
    return new Promise((resolve) => {
        setTimeout(() => {
            // Zwracamy dane z mapy lub null, jeśli ID nie istnieje
            const studentData = MOCK_STUDENT_INFO_MAP[idKey];
            resolve(studentData || null);
        }, 300); // Bardzo szybkie ładowanie (dane statyczne)
    });
};