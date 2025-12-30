const MOCK_TEACHER_SCHEDULE = {
    '1': [ // ID Nauczyciela
        { 
            id: 501, 
            dayOfWeek: 'Poniedziałek', 
            startTime: '11:00', 
            subjectName: 'Matematyka', 
            className: '3A', 
            room: '15' 
        },
        { 
            id: 502, 
            dayOfWeek: 'Wtorek', 
            startTime: '8:00', 
            subjectName: 'Statystyka', 
            className: '4B', 
            room: '102' 
        },
        { 
            id: 503, 
            dayOfWeek: 'Środa', 
            startTime: '13:00', 
            subjectName: 'Szachy', 
            className: 'Koło', 
            room: 'Biblioteka' 
        },
        { 
            id: 504, 
            dayOfWeek: 'Czwartek', 
            startTime: '11:00', 
            subjectName: 'Matematyka', 
            className: '3A', 
            room: '15' 
        },
        { 
            id: 505, 
            dayOfWeek: 'Piątek', 
            startTime: '9:00', 
            subjectName: 'Statystyka', 
            className: '4A', 
            room: '105' 
        },
    ]
};

export const fetchTeacherSchedule = (teacherId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_TEACHER_SCHEDULE[String(teacherId)] || []);
        }, 300);
    });
};

// Przechowujemy zrealizowane lekcje (frekwencja + temat)
let MOCK_CONDUCTED_LESSONS = [];

export const saveLessonJournal = (lessonData) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            MOCK_CONDUCTED_LESSONS.push({
                ...lessonData,
                timestamp: new Date().toISOString()
            });
            console.log("Zapisano w dzienniku:", lessonData);
            resolve({ success: true });
        }, 600);
    });
};