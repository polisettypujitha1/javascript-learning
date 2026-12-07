const express = require("express")
const app = express()
// app.get("/api/info",(req,res) => {
//     res.json({
//          name: "Pujitha",
//     technology: "Express"
//     })
// })
app.get("/users/:id", (req, res) => {
  res.send(req.params.id)
})
app.get("/users/:userId/orders/:orderId", (req, res) => {
  res.json(req.params)
})

app.get("/search", (req, res) => {
  res.json(req.query);
})
app.get("/books", (req,res) => {
    res.json(req.query)
})

app.get("/headers", (req, res) => {
  res.json(req.headers.host)
})


app.use(express.json())

// app.post("/users", (req, res) => {
//   if (!req.body.name) {
//     return res.status(400).json({
//       message: "Name is required"
//     });
//   }

//   res.status(201).json(req.body);
// });
// app.get("/users",(req,res) => {
//   res.send("Users endpoint")
// })
app.use(express.json());
app.use((req, res, next) => {
  console.log("Middleware");
  next()
});
app.post("/users", (req, res) => {
    console.log(req.body)
   res.json(req.body)
})
 app.get("/error", (req, res) => {
   throw new Error("Something went wrong");
 })


app.listen(3000, () => {
    console.log("Server Running")
})