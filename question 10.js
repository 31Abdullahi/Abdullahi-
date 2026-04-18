function gradeScore(score) {
  if (score >= 70 && score <= 100) return 'A';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}
const students = [
  { name: 'Amara', score: 88 },
  { name: 'John', score: 62 },
  { name: 'Ada', score: 45 },
  { name: 'Tunde', score: 30 }
];

function summarizeStudent(students) {
  return students.map(student => {
    const grade = gradeScore(student.score);
    return `${student.name} scored ${student.score} — Grade: ${grade}`;
  });
}

console.log(summarizeStudent(students));