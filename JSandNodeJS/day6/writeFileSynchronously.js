// const fs = require("node:fs");

// try {
//     fs.writeFileSync("employee.txt", "Employee Name: Rahul");
//     console.log("File written successfully");
// } catch (error) {
//     console.log("Error:", error.message);
// }

// console.log("Program completed");



const fs = require("node:fs");

fs.writeFile("employees/data.txt", "Hello Node.js", (error) => {
    if (error) {
        console.log("Error:", error.code);
        return;
    }

    console.log("File written successfully");
});