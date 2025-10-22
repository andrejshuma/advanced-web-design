const students = [
    { name: "Nick", grade: 10 },
    { name: "John", grade: 15 },
    { name: "Julia", grade: 19 },
    { name: "Nathalie", grade: 9 },
];

let totalGrade =
    students.filter(student => student.grade>10)
    .map(student => student.grade)
    .reduce((a,b) => a+b, 0)

console.log(totalGrade)