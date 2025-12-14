// Mapa ID Studenta -> Tablica uwag
const MOCK_NOTES_MAP = {
    // --- DANE DLA STUDENTA ID 1 (Stanisław Kowalski) ---
    '1': [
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
    ],

    // --- DANE DLA STUDENTA ID 2 (Anna Nowak) ---
    '2': [
        {
            id: 10,
            date: '2025-12-01',
            type: 'Pochwała',
            subjectName: 'Język Angielski',
            teacher: 'Tomasz Lis',
            description: 'Wzorowa praca pisemna, wykraczająca poza podstawę programową.',
        },
        {
            id: 11,
            date: '2025-12-10',
            type: 'Negatywna',
            subjectName: 'Biologia',
            teacher: 'Marta Kaliska',
            description: 'Używanie telefonu podczas lekcji po upomnieniu.',
        },
    ],

    // --- DANE DLA STUDENTA ID 3 (Michał Zieliński) ---
    '3': [
        {
            id: 20,
            date: '2025-10-01',
            type: 'Negatywna',
            subjectName: 'Chemia',
            teacher: 'Jan Wiśniewski',
            description: 'Spóźnienie na zajęcia bez uzasadnienia.',
        },
        {
            id: 21,
            date: '2025-11-01',
            type: 'Pozytywna',
            subjectName: 'Wychowanie Fizyczne',
            teacher: 'Marek Lato',
            description: 'Wyjątkowe zaangażowanie w turniej międzyszkolny.',
        },
    ],
};

/**
 * @function fetchStudentNotes
 * @description Symuluje asynchroniczne pobieranie uwag studenta z API z mapy.
 * @param {number} studentId - ID studenta.
 * @returns {Promise<Array>} Tablica obiektów uwag lub pusta tablica.
 */
export const fetchStudentNotes = (studentId) => {
    const idKey = String(studentId); // Konwersja na string do wyszukiwania w mapie
    
    return new Promise((resolve) => {
        setTimeout(() => {
            const studentNotes = MOCK_NOTES_MAP[idKey] || [];
            
            // Zwracamy posortowane dane (od najnowszej)
            resolve(studentNotes.sort((a, b) => new Date(b.date) - new Date(a.date)));
        }, 450);
    });
};