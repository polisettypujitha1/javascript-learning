const fs = require("node:fs")
// fs.unlink("employe.txt",(error) => {
//     if(error) {
//        console.log(error.message) 
//        return
//     }
//     console.log("File deleted successfully")
// })
// console.log("Program Continues...")
try {
fs.unlinkSync("employee.txt")
console.log("File deleted Successfully")
} catch (error) {
    console.log(error.message)
    
}
console.log("Program Continues")
