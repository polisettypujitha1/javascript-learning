const fs = require("node:fs");

//fs.mkdir("employee",{recursive : true}, (error) => {
    fs.mkdir("company/employee/development",{recursive: true}, (error) => {
    if (error) {
        console.log("Error:",  error.message);
        return;
    }

    console.log("Folder created successfully");
});