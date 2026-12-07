class Task {
    constructor(id,title,status) {
        this.id = id
        this.title = title
        this.status = status
    }
    displayTask() {
        console.log("ID: ",this.id)
        console.log("Title: ",this.title)
        console.log("Status: ", this.status)
    }
    completeTask() {
        this.status = "Completed"
    }
    updateTitle(newTitle) {
        this.title = newTitle
    }
    
}
const task1 = new Task(1, "Learn Node.js", "Pending")
const  task2 =  new Task(2, "Practice JavaScript", "Completed")
task1.displayTask()
task1.completeTask()
console.log("After completing task:")
task1.displayTask()
//task2.displayTask()
task1.updateTitle("Learn Express.js")
console.log("After Updating Title:")
task1.displayTask()