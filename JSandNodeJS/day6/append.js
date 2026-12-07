// const fs = require("node:fs");

// fs.appendFile("employee.txt", "\nEmployee ID: 101", (error) => {
//     if (error) {
//         console.log("Error:", error.message);
//         return;
//     }

//     console.log("Content appended successfully");
// });











const fs = require("node:fs")
fs.appendFile(".employee/employe.txt","\nEmployee Department: Development",(error) => {
    if(error) {
        console.log(error.message)
        return
    }
    console.log("Content appended successfully")
})
console.log("Program Continues...")