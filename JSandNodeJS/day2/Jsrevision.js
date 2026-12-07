const arr = ["puja","Ravi","Sai","Nicy","Janu"]
for(let i = 0; i < arr.length; i++) {
    console.log(arr[i])
}

const numbers = [10, 20, 30, 40];
const sum = numbers.reduce((total,number) => {
    return total + number
},0)
console.log(sum)

const salaries = [15000, 25000, 35000, 45000, 55000];
const total = salaries.filter(salary => salary > 30000)
.map(salary => salary * 1.10)
.reduce((sum,salary) => sum + salary,0)
console.log(total)


const employees = [
    { id: 101, name: "Puja", department: "Backend", salary: 30000 },
    { id: 102, name: "Pujitha", department: "Backend", salary: 35000 },
    { id: 103, name: "Pujitha", department: "Backend", salary: 40000 },
    { id: 104, name: "Puji", department: "Backend", salary: 45000 }
];

employees.push(
    { id: 105, name: "Pujitha", department: "Backend", salary: 35000 },
    { id: 106, name: "Pujitha", department: "Backend", salary: 35000 },
    { id: 107, name: "Pujitha", department: "Backend", salary: 35000 }
);

for (let i = 0; i < employees.length; i++) {
    console.log(employees[i].name);
}

console.log("Total employees:", employees.length);
console.log("Second employee:", employees[1]);

const {name,salary} = employees[0]
console.log(name)
console.log(salary)

const updatedEmployees= [...employees, {
    id: 108, name : "Rahul", department : "Testing", salary : 40000
}]
console.log(updatedEmployees)


function calculateTotal(...salary) {
    const total = salary.reduce((sum,salaries) =>  sum+salaries,0)
    console.log(total)
}
calculateTotal(30000, 40000, 50000);