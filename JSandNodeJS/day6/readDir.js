const fs = require("node:fs")
// fs.readdir(".",(error,files) => {
//     if(error) {
//         console.log(error.message)
//         return
//     }
//     console.log(files)
// })

fs.readdir(".", { withFileTypes: true }, (error, entries) => {
    if (error) {
        console.log(error.message);
        return;
    }

    entries.forEach((entry) => {
        console.log(entry.name, entry.isDirectory() ? "Folder" : "File");
    });
});