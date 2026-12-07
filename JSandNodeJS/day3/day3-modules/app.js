// import {getEmployeeDetails,calculateAnnualSalary} from "./employee.js"
// const employeeDetails = getEmployeeDetails()
// console.log(employeeDetails)
// const Salary = calculateAnnualSalary(35000)
// console.log(Salary)

// import calculateSalary from "./employee.js";
// console.log(calculateSalary(40000))

// import divide,{ subtract } from "./employee.js";
// console.log(subtract(10,5))
// console.log(divide(10,5))


const {getEmployeeDetails,calculateAnnualSalary,add} = require("./employee")
console.log(getEmployeeDetails())
console.log(calculateAnnualSalary(30000))