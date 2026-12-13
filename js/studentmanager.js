// Add, display, search and delete students
import { Student } from "./student.js";
import { getStatus } from "./result.js";

export class StudentManager {
  constructor() {
    this.students = []; // array of Student objects
  }

  // Returns false if the ID already exists
  addStudent(id, name, email, marks) {
    if (this.searchStudent(id)) return false;
    this.students.push(new Student(id, name, email, marks));
    return true;
  }

  searchStudent(id) {
    return this.students.find((student) => student.id === id);
  }

  deleteStudent(id) {
    this.students = this.students.filter((student) => student.id !== id);
  }

  displayStudents(tableBody, list = this.students) {
    tableBody.innerHTML = "";

    if (list.length === 0) {
      const cell = tableBody.insertRow().insertCell();
      cell.colSpan = 6;
      cell.textContent = "No students yet. Add one using the form above.";
      return;
    }

    list.forEach((student) => {
      const row = tableBody.insertRow();
      const status = getStatus(student.marks);

      [student.id, student.name, student.email, student.marks, status].forEach((value) => {
        row.insertCell().textContent = value;
      });
      row.cells[4].className = status.toLowerCase();

      const button = document.createElement("button");
      button.textContent = "Delete";
      button.className = "delete";
      button.dataset.id = student.id;
      row.insertCell().appendChild(button);
    });
  }
}