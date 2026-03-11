const express = require("express");
const Expense = require("../models/expense");
const router = express.Router();
// add expense
router.post("/add", async (req,res)=>{
const {amount, description, category} = req.body;
const expense = new Expense({
        amount,
        description,
        category
    });
await expense.save();
res.json(expense);
});

// get expenses
router.get("/all", async (req,res)=>{
const expenses = await Expense.find();
res.json(expenses);
});

// delete expense
router.delete("/delete/:id", async (req,res)=>{
await Expense.findByIdAndDelete(req.params.id);
res.json({message:"deleted"});

});
module.exports = router;