// export function getEmployeeDetails() {
//     return {
//         id : 101,
//         name : "Puja",
//         department : "Backend"
//     }
// }

// export function calculateAnnualSalary(monthlySalary){
//    return    monthlySalary * 12 
// }

// function calculateSalary(monthlySalary) {
//     return monthlySalary * 12
// }
// export default calculateSalary

// export function subtract(a,b) {
//     return a-b
// }

// export default function divide(a,b) {
//     return a % b
// }

function getEmployeeDetails() {
    return {
        id : 101,
        name : "Puja",
        company : "Google"
    }
}
function calculateAnnualSalary(monthlySalary) {
    return monthlySalary * 12
}
function add(a,b) {
    return a + b
}

module.exports = {
    getEmployeeDetails,
    calculateAnnualSalary,add
}