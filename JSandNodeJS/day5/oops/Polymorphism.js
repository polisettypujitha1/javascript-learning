class Employee {
    constructor(name,baseSalary) {
        this.name = name
        this.baseSalary = baseSalary
    }

    calculateSalary() {
        return this.baseSalary
    }   
}
class Developer extends Employee {
     bonus 
    constructor(name,baseSalary,bonus) {
        super(name,baseSalary)
        this.bonus = bonus
    }
    calculateSalary(){
        return this.baseSalary + this.bonus
    }
}
class Manager extends Employee{
    
    constructor(name,baseSalary,allowance) {
        super(name,baseSalary)
        this.allowance = allowance
    }
    calculateSalary (){
        return this.baseSalary + this.allowance
    }
}

const developer = new Developer("John",5000,40000)
const manager = new Manager("Puja",40000,50000)
console.log(developer.calculateSalary())
console.log(manager.calculateSalary())