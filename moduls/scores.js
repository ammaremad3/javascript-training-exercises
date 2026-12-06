export const students = [
  { name: "Tariq",  scores: { Math: 88, Science: 91, Coding: 94, Fitness: 75, Communication: 84 } },
  { name: "Layla",  scores: { Math: 92, Science: 85, Coding: 89, Fitness: 90, Communication: 95 } },
  { name: "Zaid",   scores: { Math: 74, Science: 78, Coding: 82, Fitness: 88, Communication: 79 } },
  { name: "Nour",   scores: { Math: 97, Science: 93, Coding: 96, Fitness: 81, Communication: 90 } },
  { name: "Sami",   scores: { Math: 81, Science: 76, Coding: 85, Fitness: 92, Communication: 77 } }
];

const subjects = ["Math", "Science", "Coding", "Fitness", "Communication"];

export function displayAllScores() {
  console.log("Name\t\tMath\tScience\tCoding\tFitness\tCommunication");
  students.forEach((student) => {
    const s = student.scores;
    console.log(
      `${student.name}\t\t${s.Math}\t${s.Science}\t${s.Coding}\t${s.Fitness}\t${s.Communication}`
    );
  });
}

export function averagePerTest() {
  subjects.forEach((subject) => {
    const total = students.reduce((sum, student) => sum + student.scores[subject], 0);
    const avg = (total / students.length).toFixed(1);
    console.log(`${subject} test average = ${avg}%.`);
  });
}

export function averagePerStudent() {
  students.forEach((student) => {
    const values = Object.values(student.scores);
    const total = values.reduce((sum, score) => sum + score, 0);
    const avg = (total / values.length).toFixed(1);
    console.log(`${student.name}'s test average = ${avg}%.`);
  });
}

export function selectRandomStudent() {
  const randomIndex = Math.floor(Math.random() * students.length);
  console.log(students[randomIndex].name);
}