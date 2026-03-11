const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const expenseRoutes = require("./routes/expense");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/expenseDB")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/expense", expenseRoutes);

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});