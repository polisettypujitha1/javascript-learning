// const fs = require("node:fs") 

// const data = fs.readFile("data.txt","utf8", (error,data) => {
//     if(error) {
//         console.log("Error: ",error.message)
//     }
//     else {
//         console.log(data)
//     }  
// })
// console.log("File operation completed")


const fs = require("node:fs/promises")
// const data = fs.readFile("data.txt","utf8")
//             .then((data) => { console.log(data)})
//             .catch((error) => { console.log(error)})
//             .finally(() => console.log("File operation completed"))


// async function readData() {
//     try {
//     const data = await fs.readFile("dataa.txt","utf-8")
//     console.log(data)
//     }
//     catch (error) {
//         console.log("Error: ", error.message)
//     }
//     finally {
//         console.log("File operation completed")
//     }
// }
// readData()

async function readData(){
    try {
    const data = await fs.readFile("employees.json","utf8")
    const employee = JSON.parse(data)
    for(let i = 0; i < employee.length; i++) {
        console.log("Employee Name: ",employee[i].name)
        console.log("Department: ",employee[i].department)
        console.log("Salary: ",employee[i].salary)
        
    }
}
catch (error) {
    console.log("Error: ", error.message)
}
finally {
    console.log("Employee processing completed")
}
}
readData()
