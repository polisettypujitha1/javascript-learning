const express = require("express")
const app = express()
app.use(express.json())

const employees = [
  {
    id: 1,
    name: "Arun",
    role: "Developer"
  },
  {
    id: 2,
    name: "Ravi",
    role: "Tester"
  },
  {
    id: 3,
    name: "Kiran",
    role: "Developer"
  }
]
app.get("/employees",(req,res) => {
    const role = req.query.role
   // const salary = req.params.salary
   const filteredEmployees = employees.filter((emp) => {
    return emp.role === role
   })
    res.json({
         status: "success",
        message: "Employees fetched successfully",
        data: filteredEmployees
    })
})
app.listen(3000, () => {
    console.log("Server running...")
})