class Employee {
    constructor(name,salary) {
        this.name = name
        this.salary = salary
       
    }
    displayDetails() {
        console.log("Name: ",this.name)
        console.log("Salary: ", this.salary)
    }
}
class Developer extends Employee {
    constructor(name,salary,language) {
        super(name,salary)
        this.language = language
    }
    displayDeveloperDetails() {
        super.displayDetails()
        console.log("Language :", this.language)
    }
}
const developer =new Developer("Puja",30000,"JavaScript")
developer.displayDeveloperDetails()