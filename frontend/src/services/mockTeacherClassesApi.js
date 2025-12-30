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

// Mapa ID Klasy -> Lista Uczniów wraz z ocenami (dla konkretnego przedmiotu)
let MOCK_CLASS_STUDENTS_MAP = {
    '1': [ // Dane dla klasy 3A
        {
            id: 1,
            firstName: 'Jan',
            lastName: 'Kowalski',
            grades: [
                { id: 1001, value: '5', weight: 3, category: 'Sprawdzian', date: '2025-11-10' },
                { id: 1002, value: '4+', weight: 1, category: 'Aktywność', date: '2025-11-20' }
            ],
            attendance: '95%',
            birthDate: '2005-08-15'
        },
        {
            id: 2,
            firstName: 'Marek',
            lastName: 'Nowak',
            grades: [
                { id: 1003, value: '3', weight: 3, category: 'Sprawdzian', date: '2025-11-10' },
                { id: 1004, value: '2', weight: 2, category: 'Kartkówka', date: '2025-11-15' }
            ],
            attendance: '82%',
            birthDate: '2005-05-12'
        }
    ],
    '2': [ // Dane dla klasy 3B
        {
            id: 3,
            firstName: 'Anna',
            lastName: 'Wiśniewska',
            grades: [
                { id: 1005, value: '6', weight: 5, category: 'Projekt', date: '2025-12-01' }
            ],
            attendance: '100%',
            birthDate: '2006-01-20'
        }
    ]
};

/**
 * @function fetchClassStudents
 * @description Pobiera listę uczniów dla danej klasy wraz z ich danymi do panelu nauczyciela.
 */
export const fetchClassStudents = (classId) => {
    const idKey = String(classId);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_CLASS_STUDENTS_MAP[idKey] || []);
        }, 500);
    });
};
export const saveMultipleGrades = (gradesToSave) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            gradesToSave.forEach(newGrade => {
                // Szukamy ucznia we wszystkich klasach w naszej mapie
                for (let classId in MOCK_CLASS_STUDENTS_MAP) {
                    const student = MOCK_CLASS_STUDENTS_MAP[classId].find(
                        s => String(s.id) === String(newGrade.studentId)
                    );
                    
                    if (student) {
                        // Dodajemy nową ocenę do tablicy ocen ucznia
                        student.grades.push({
                            id: Math.random(), // Generujemy tymczasowe ID
                            value: newGrade.value,
                            weight: newGrade.weight,
                            category: newGrade.category,
                            date: newGrade.date
                        });
                    }
                }
            });
            
            console.log("Dane w pamięci zostały zaktualizowane!");
            resolve({ success: true });
        }, 800);
    });
};

export const addStudentRemark = (studentId, remarkText) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            for (let classId in MOCK_CLASS_STUDENTS_MAP) {
                const student = MOCK_CLASS_STUDENTS_MAP[classId].find(
                    s => String(s.id) === String(studentId)
                );
                if (student) {
                    if (!student.remarks) student.remarks = [];
                    student.remarks.push({
                        id: Math.random(),
                        text: remarkText,
                        date: new Date().toLocaleDateString()
                    });
                }
            }
            resolve({ success: true });
        }, 500);
    });
};