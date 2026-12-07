const express = require("express")
const app = express()
app.use(express.json())
app.get("/employees",(req,res) => {
    res.status(200).json({
        "status" : "Success",
        "message" : "Employees fetched successfully",
        "data" : [
        {
            "id": 1,
            "name": "Arun",
            "role": "Developer",
            "salary": 30000
        },
        {
            "id": 2,
            "name": "Ravi",
            "role": "Tester",
            "salary": 25000
        }
    ]
    })

})

app.listen(3000,() => {
    console.log("Server Running")
})