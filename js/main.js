// Connects all modules with the page
import { StudentManager } from "./studentmanager.js";
import { calculateAverage, getStatus } from "./result.js";

const manager = new StudentManager();

const studentForm = document.getElementById("studentForm");
const searchForm = document.getElementById("searchForm");
const showAllBtn = document.getElementById("showAllBtn");
const tableBody = document.getElementById("studentTableBody");
const message = document.getElementById("message");
const summary = document.getElementById("summary");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function refresh(list) {
  manager.displayStudents(tableBody, list);

  if (manager.students.length === 0) {
    summary.textContent = "";
    return;
  }
  const average = calculateAverage(manager.students);
  summary.textContent =
    `Total students: ${manager.students.length} | Class average: ${average.toFixed(2)} (${getStatus(average)})`;
}

// Add student
studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const id = Number(document.getElementById("studentId").value);
  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const marks = Number(document.getElementById("studentMarks").value);

  if (!name) return showMessage("Please enter the student's name.", "error");
  if (!manager.addStudent(id, name, email, marks)) {
    return showMessage(`A student with ID ${id} already exists.`, "error");
  }

  studentForm.reset();
  refresh();
  showMessage(`${name} added.`, "success");
});

// Search student
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = Number(document.getElementById("searchId").value);
  const student = manager.searchStudent(id);

  if (!student) {
    refresh();
    return showMessage(`No student found with ID ${id}.`, "error");
  }
  refresh([student]);
  showMessage(`Student with ID ${id} found.`, "success");
});

showAllBtn.addEventListener("click", () => {
  searchForm.reset();
  refresh();
  showMessage("", "");
});

// Delete student (one listener for the whole table)
tableBody.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete")) return;
  const id = Number(event.target.dataset.id);
  manager.deleteStudent(id);
  refresh();
  showMessage(`Student with ID ${id} deleted.`, "success");
});

refresh();