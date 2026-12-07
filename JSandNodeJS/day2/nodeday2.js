// const EventEmitter = require("node:events");

// const event = new EventEmitter();

// event.on("greet", () => {
//     console.log("Hello! Welcome.");
// });

// event.emit("greet");


 const fs = require("node:fs")

// const data = fs.readFile("employee.txt","utf8",(err,data) => {
//     if(err) {
//         console.log("Error:" ,err.message)
//         return
//     }
//     console.log(data)
// })

// let content = " pujitha , backend, 35000"
// fs.writeFile("employee.txt",content,(error) => {
//     if(error) {
//         console.log("Error: ", error.message)
//         return
//     }
//     console.log("Data added successfully")
// })

// content = "\nRavi, Testing, 40000"
// fs.appendFile("employee.txt",content,(err) => {
//     if(err) {
//         console.log("Error: ",err.message)
//         return
//     }
//     console.log("Employee added successfully")
// })

// const EventEmitter = require("node:events")
// const event = new EventEmitter()
// event.on("employeeAdded", ()=> {
//     console.log("Employee added successfully")
// })
// event.emit("employeeAdded")

// event.on("employeeDeleted", () => {
//     console.log("Employee deleted Successfully")
// })
// event.emit("employeeDeleted")


const crypto = require("node:crypto")
const hash = crypto
.createHash("sha256")
.update("Pujitha")
.digest("hex")
console.log(hash)

const hash1 = crypto
.createHash("sha256")
.update("Puja456")
.digest("hex")
console.log(hash1)

console.log(hash === hash1)
