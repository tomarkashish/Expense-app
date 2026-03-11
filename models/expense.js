const mongoose = require("mongoose");
const expenseSchema = new mongoose.Schema({
  amount: Number,
  description: String,
  category: String
});

module.exports = mongoose.model("Expense", expenseSchema);