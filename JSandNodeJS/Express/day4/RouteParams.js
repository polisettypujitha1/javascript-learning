const express = require("express")
const app = express()
app.get("/api/employees/:id", (req,res)=> {
    console.log(req.params)
     res.json({
        employeeId: req.params.id
    })
})
app.listen(3000, () => {
    console.log("Server Running")
})