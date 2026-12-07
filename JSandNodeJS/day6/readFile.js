const fs = require("node:fs")
try{
const data = fs.readFileSync("dataa.txt","utf8")
console.log(data)
}
catch(error) {
// console.log("Error: ", error.message)
//throw new Error
//throw error
//throw new Error("File Doesn't exist")

//throw new Error("Unable to read the file", {cause : error})
return error
}
console.log("Reading Completed")