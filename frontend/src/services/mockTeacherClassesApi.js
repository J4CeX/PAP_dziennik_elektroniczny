// Mapa ID Nauczyciela -> Przedmioty -> Klasy
const MOCK_TEACHER_SUBJECTS_MAP = {
    '1': [ // Dane dla nauczyciela o ID 1
        {
            id: 101,
            name: 'Matematyka',
            classes: [
                { id: 1, sign: '3A', studentCount: 25 },
                { id: 2, sign: '3B', studentCount: 22 },
                { id: 5, sign: '4F', studentCount: 19 }
            ]
        },
        {
            id: 102,
            name: 'Statystyka',
            classes: [
                { id: 3, sign: '4A', studentCount: 20 },
                { id: 4, sign: '4B', studentCount: 21 }
            ]
        },
        {
            id: 103,
            name: 'Szachy',
            classes: [
                { id: 6, sign: 'Koło Zainteresowań', studentCount: 12 }
            ]
        }
    ]
};

export const fetchTeacherSubjects = (teacherId) => {
    const idKey = String(teacherId);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_TEACHER_SUBJECTS_MAP[idKey] || []);
        }, 400);
    });
};