// Przykładowe dane uwag dla Studenta ID 1
const MOCK_NOTES_DATA = [
    {
        id: 1,
        date: '2025-10-15',
        type: 'Pochwała',
        subjectName: 'Matematyka',
        teacher: 'Piotr Nowak',
        description: 'Bardzo aktywne uczestnictwo w dyskusji dotyczącej geometrii analitycznej. Świetne zadanie dodatkowe!',
    },
    {
        id: 2,
        date: '2025-10-20',
        type: 'Negatywna',
        subjectName: 'Język Polski',
        teacher: 'Anna Kowalska',
        description: 'Przeszkadzanie na lekcji, głośne komentowanie pracy innych uczniów.',
    },
    {
        id: 3,
        date: '2025-11-05',
        type: 'Pozytywna',
        subjectName: 'Fizyka',
        teacher: 'Marta Kaliska',
        description: 'Przygotowanie wzorowego doświadczenia z optyki na zajęcia laboratoryjne.',
    },
    {
        id: 4,
        date: '2025-11-20',
        type: 'Negatywna',
        subjectName: 'Historia',
        teacher: 'Ewa Zielińska',
        description: 'Brak pracy domowej po raz drugi w tym miesiącu.',
    },
];

/**
 * @function fetchStudentNotes
 * @description Symuluje asynchroniczne pobieranie uwag studenta z API.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Array>} Tablica obiektów uwag.
 */
export const fetchStudentNotes = (studentId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (studentId === 1) {
                // Zwracamy posortowane dane (np. od najnowszej)
                resolve(MOCK_NOTES_DATA.sort((a, b) => new Date(b.date) - new Date(a.date)));
            } else {
                resolve([]);
            }
        }, 450);
    });
};