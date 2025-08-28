function topStudents(students) {
  let arr = [...students].map(st => {
    let avg = st.scores.reduce((a, b) => a + b, 0) / st.scores.length;
    return { name: st.name, average: Math.round(avg) };
  });

  let maxAvg = Math.max(...arr.map(s => s.average));
  return arr.filter(s => s.average === maxAvg);
}

const students = new Set([
  { name: "Alice", scores: [90, 85, 92] },
  { name: "Bob", scores: [75, 80, 85] },
  { name: "Charlie", scores: [90, 95, 85] },
  { name: "Jack", scores: [100, 100, 100] }
]);

console.log(topStudents(students));
