const express = require("express")
const app = express()
app.use(express.json())
const employees = [{
    id:1,
    name : "Arun",
    role : "Developer",
    salary : 30000
},
{
    id: 2,
    name : "Ravi",
    role : "Tester",
    salary : 25000
}]
app.get("/employees", (req,res) => {
    const name = req.query.name
    const searchEmployee = employees.find((emp) => {
        return emp.name.toLowerCase() === name.toLowerCase()
    })

    if(!searchEmployee) {
      return  res.status(404).json({
            "status" : "error",
            "message" : "Employee Not Found",
            "data" : null
        })
    }
    res.status(200).json({
        "status" : "success",
        "message" : "Employee Fetched Successfully",
        "data" : searchEmployee
    })
})
app.listen(3000, () => {
    console.log("Server running...")
})