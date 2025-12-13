import { studentService } from './studentService';

const newStudent = {
  name: "Jan",
  surname: "Kowalski",
  gender: "M",
  birth_date: "2005-09-15",
  addmission_date: "2021-09-01",
  group_id: 1
};

studentService.create(newStudent)
  .then(response => console.log("Student created:", response.data))
  .catch(err => console.error(err));