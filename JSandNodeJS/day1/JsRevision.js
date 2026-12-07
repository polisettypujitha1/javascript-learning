let name = "puja"
let salary = 50000
let department = "IT"


console.log(name)
console.log(salary)
console.log(department)

if(salary > 25000){
    console.log("Eligible")

}
else {
    console.log("Not Eligible")
}

function calculateAnnualSalary(salary){
    let res = salary * 12
    return res
}
let annualSalary = calculateAnnualSalary(30000)
console.log(annualSalary)

for(let i = 1; i <= 10; i++) {
    console.log(i)
}

let sum = 0;
for(let i = 0; i <= 10; i++) {
    sum = sum + i
}
console.log(sum)

for(let i = 1; i <= 20; i++) {
    if(i % 2 == 0) {
        console.log(i)
    }
}