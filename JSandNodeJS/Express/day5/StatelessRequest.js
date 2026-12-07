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
app.get("/employees/:id", (req,res) => {
    const id = Number(req.params.id)
    const employee = employees.find( (emp) => {
        return emp.id === id
    })
    if(!employee) {
      return   res.status(404).json({
            "status" : "Failed",
            "message" : "Employee Not Found"
        })
    }
    res.json({
        "status" : "Success",
        "message" : "Employee Fetched Successfully",
        "data" : {
            id: employee.id,
            name : employee.name,
            role : employee.role,
            salary : employee.salary 
        }
    })
})
app.listen(3000,() => {
    console.log("Server Running...")
})