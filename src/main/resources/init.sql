CREATE TABLE IF NOT EXISTS users (
    user_id SERIAL NOT NULL CONSTRAINT pk_users PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL,
    CONSTRAINT chk_role CHECK (role IN ('Admin', 'Teacher', 'Parent', 'Student'))
);

CREATE TABLE IF NOT EXISTS admins (
    admin_id SERIAL NOT NULL CONSTRAINT pk_admins PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE,
    name TEXT NOT NULL,
    surname TEXT NOT NULL,
    CONSTRAINT fk_admins_users FOREIGN KEY ( user_id ) REFERENCES users ( user_id ) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS teachers (
    teacher_id SERIAL NOT NULL CONSTRAINT pk_teachers PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE,
    name TEXT NOT NULL,
    surname TEXT NOT NULL,
    gender TEXT NOT NULL,
    birth_date DATE NOT NULL,
    degree TEXT NOT NULL,
    CONSTRAINT chk_gender_teachers CHECK (gender = 'Male' OR gender = 'Female'),
    CONSTRAINT fk_teachers_users FOREIGN KEY ( user_id ) REFERENCES users ( user_id ) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS groups (
    group_id SERIAL NOT NULL CONSTRAINT pk_groups PRIMARY KEY,
    group_sign TEXT NOT NULL,
    group_number INTEGER NOT NULL,
    class_tutor_id INTEGER NOT NULL,
    establishment_date DATE NOT NULL,
    graduation_date DATE NOT NULL,
    CONSTRAINT uq_group_sign_number UNIQUE (group_sign, group_number),
    CONSTRAINT fk_class_tutor FOREIGN KEY ( class_tutor_id ) REFERENCES teachers ( teacher_id )
);

CREATE TABLE IF NOT EXISTS students (
    student_id SERIAL NOT NULL CONSTRAINT pk_students PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE,
    name TEXT NOT NULL,
    surname TEXT NOT NULL,
    gender TEXT NOT NULL,
    group_id INTEGER NOT NULL,
    birth_date DATE NOT NULL,
    admission_date DATE NOT NULL,
    CONSTRAINT fk_students_group FOREIGN KEY ( group_id ) REFERENCES groups ( group_id ),
    CONSTRAINT chk_gender_students CHECK (gender = 'Male' OR gender = 'Female'),
    CONSTRAINT fk_students_users FOREIGN KEY ( user_id ) REFERENCES users ( user_id ) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS parents (
    parent_id SERIAL NOT NULL CONSTRAINT pk_parents PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE,
    name TEXT NOT NULL,
    surname TEXT NOT NULL,
    gender TEXT NOT NULL,
    birth_date DATE NOT NULL,
    CONSTRAINT chk_gender_parents CHECK (gender = 'Male' OR gender = 'Female'),
    CONSTRAINT fk_parents_users FOREIGN KEY ( user_id ) REFERENCES users ( user_id ) ON DELETE CASCADE
);

CREATE TABLE students_parents (
    sp_id SERIAL NOT NULL CONSTRAINT pk_students_parents PRIMARY KEY,
    parent_id INTEGER NOT NULL,
    student_id INTEGER NOT NULL,
    CONSTRAINT fk_sp_parent FOREIGN KEY ( parent_id ) REFERENCES parents ( parent_id ) ON DELETE CASCADE,
    CONSTRAINT fk_sp_student FOREIGN KEY ( student_id ) REFERENCES students ( student_id ) ON DELETE CASCADE,
    CONSTRAINT uq_students_parents UNIQUE (student_id, parent_id)
);

CREATE TABLE IF NOT EXISTS lessons (
    lesson_id SERIAL NOT NULL CONSTRAINT pk_lessons PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS subjects (
    subject_id SERIAL NOT NULL CONSTRAINT pk_subjects PRIMARY KEY,
    lesson_id INTEGER NOT NULL,
    teacher_id INTEGER NOT NULL,
    group_id INTEGER NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    day_of_week TEXT NOT NULL,
    room TEXT NOT NULL,
    CONSTRAINT fk_subjects_lesson FOREIGN KEY ( lesson_id ) REFERENCES lessons ( lesson_id ),
    CONSTRAINT fk_subjects_teacher FOREIGN KEY ( teacher_id ) REFERENCES teachers ( teacher_id ),
    CONSTRAINT fk_subjects_group FOREIGN KEY ( group_id ) REFERENCES groups ( group_id )
);

CREATE TABLE IF NOT EXISTS grades (
    grade_id SERIAL NOT NULL CONSTRAINT pk_grades PRIMARY KEY,
    student_id INTEGER NOT NULL,
    teacher_id INTEGER NOT NULL,
    lesson_id INTEGER NOT NULL,
    grade NUMERIC(2, 1) NOT NULL,
    weight INTEGER NOT NULL,
    description TEXT,
    CONSTRAINT fk_grades_student FOREIGN KEY ( student_id ) REFERENCES students ( student_id ) ON DELETE CASCADE,
    CONSTRAINT fk_grades_teacher FOREIGN KEY ( teacher_id ) REFERENCES teachers ( teacher_id ),
    CONSTRAINT fk_grades_lesson FOREIGN KEY ( lesson_id ) REFERENCES lessons ( lesson_id ) ON DELETE CASCADE,
    CONSTRAINT chk_grade CHECK (grade >= 1 AND grade <= 6),
    CONSTRAINT chk_weight CHECK (weight >= 1)
);

CREATE TABLE IF NOT EXISTS tests (
    test_id SERIAL NOT NULL CONSTRAINT pk_tests PRIMARY KEY,
    name TEXT NOT NULL,
    lesson_id INTEGER NOT NULL,
    group_id INTEGER NOT NULL,
    test_date DATE NOT NULL,
    CONSTRAINT fk_tests_lesson FOREIGN KEY ( lesson_id ) REFERENCES lessons ( lesson_id ) ON DELETE CASCADE,
    CONSTRAINT fk_tests_group FOREIGN KEY ( group_id ) REFERENCES groups ( group_id )
);

CREATE TABLE IF NOT EXISTS remarks (
    remark_id SERIAL NOT NULL CONSTRAINT pk_remarks PRIMARY KEY,
    student_id INTEGER NOT NULL,
    teacher_id INTEGER NOT NULL,
    subject_id INTEGER NOT NULL,
    type TEXT NOT NULL,
    description TEXT NOT NULL,
    date DATE NOT NULL,
    CONSTRAINT fk_remarks_student FOREIGN KEY ( student_id ) REFERENCES students ( student_id ) ON DELETE CASCADE,
    CONSTRAINT fk_remarks_teacher FOREIGN KEY ( teacher_id ) REFERENCES teachers ( teacher_id ),
    CONSTRAINT fk_remarks_subject FOREIGN KEY ( subject_id ) REFERENCES subjects ( subject_id ) ON DELETE CASCADE,
    CONSTRAINT chk_type_remarks CHECK (type = 'Positive' OR type = 'Negative')
);

CREATE TABLE IF NOT EXISTS presence (
    presence_id SERIAL NOT NULL CONSTRAINT pk_presence PRIMARY KEY,
    subject_id INTEGER NOT NULL,
    student_id INTEGER NOT NULL,
    date Date NOT NULL,
    type TEXT NOT NULL,
    CONSTRAINT fk_presence_subjects FOREIGN KEY ( subject_id ) REFERENCES subjects ( subject_id ) ON DELETE CASCADE,
    CONSTRAINT fk_presence_students FOREIGN KEY ( student_id ) REFERENCES students ( student_id ) ON DELETE CASCADE,
    CONSTRAINT chk_type_presence CHECK (type IN ('Absence', 'Lateness', 'Presence', 'Excused_Absence')),
    CONSTRAINT uq_student_presence_per_lesson UNIQUE ( student_id, subject_id, date )
);

INSERT INTO users (email, password_hash, role)
SELECT 'admin@pap.com', '$2a$12$YV.puxfQmyk8j1l/uaGArOaJ0TMqwL5sOnqgiY9ooeRZLqDQ.rp7K', 'Admin'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@pap.com');

INSERT INTO admins (user_id, name, surname)
SELECT user_id, 'Admin', 'Admin'
FROM users
WHERE email = 'admin@pap.com'
AND NOT EXISTS (SELECT 1 FROM admins a JOIN users u ON a.user_id = u.user_id WHERE u.email = 'admin@pap.com');