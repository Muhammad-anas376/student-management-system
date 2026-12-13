// Average marks and PASS / FAIL
export const PASS_MARKS = 50;

export function calculateAverage(students) {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, student) => sum + student.marks, 0);
  return total / students.length;
}

export function getStatus(marks) {
  return marks >= PASS_MARKS ? "PASS" : "FAIL";
}