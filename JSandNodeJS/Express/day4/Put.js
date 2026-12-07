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
app.put("/employees/:id",(req,res) => {
    const id = Number(req.params.id)

const employeeIndex = employees.findIndex((emp) => {
   return emp.id === id
})
if(employeeIndex === -1) {
    return res.status(404).json({
         message: "Employee not found"
    })
}
employees[employeeIndex] = {
    id : id,
    name : req.body.name,
    role : req.body.role,
    salary : req.body.salary
}
res.status(200).json({
     message: "Employee updated successfully",
    employee: employees[employeeIndex]
})

})


app.listen(3000, ()=> {
    console.log("Server Running")
})