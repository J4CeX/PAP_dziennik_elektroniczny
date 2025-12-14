// Przykładowe dane personalne dla Studenta ID 1
const MOCK_STUDENT_INFO = {
    studentId: 1,
    firstName: 'Jan',
    lastName: 'Kowalski',
    gender: 'Mężczyzna',
    dateOfBirth: '2005-08-15',
    admissionDate: '2020-09-01',
    groupId: 1, 
};

/**
 * @function fetchStudentInfo
 * @description Symuluje asynchroniczne pobieranie danych personalnych studenta.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Object>} Obiekt z danymi studenta.
 */
export const fetchStudentInfo = (studentId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (studentId === 1) {
                resolve(MOCK_STUDENT_INFO);
            } else {
                resolve(null);
            }
        }, 300); // Bardzo szybkie ładowanie (dane statyczne)
    });
};