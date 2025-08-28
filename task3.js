function compareDepartments(employees) {
  if (employees.size === 0) {
    return "Xatolik!";
  }

  let departments = { HR: [], IT: [] };

  for (let emp of employees) {
    if (departments[emp.department]) {
      departments[emp.department].push(emp.salary);
    }
  }

  let results = Object.entries(departments).map(([dep, salaries]) => {
    let avg = Math.round(
      salaries.reduce((a, b) => a + b, 0) / salaries.length
    );
    return { department: dep, average: avg };
  });

  let maxAvg = Math.max(...results.map(r => r.average));
  return results.filter(r => r.average === maxAvg);
}

const employees = new Set([
  { name: "John", salary: 50000, department: "IT" },
  { name: "Jane", salary: 60000, department: "HR" },
  { name: "Bob", salary: 55000, department: "IT" },
  { name: "Sophie", salary: 75000, department: "HR" },
  { name: "Mike", salary: 65000, department: "IT" },
  { name: "Emily", salary: 80000, department: "HR" },
  { name: "David", salary: 70000, department: "IT" },
]);

console.log(compareDepartments(employees));
