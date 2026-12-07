const fs = require("node:fs")
fs.writeFile("employee.txt","Employee Name: Rahul",(error) => {
    if (error) {
        console.log(error.message)
        return
    }
    console.log("File written successfully")
})
console.log("Program completed")
