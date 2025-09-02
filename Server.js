const e = require("express");
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const app = express()
app.use(express.json())
app.use(cors({
  origin: "http://localhost:5173", // React app URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
const PORT = 3333;

mongoose.connect("mongodb+srv://menueaswaran_db_user:expenseBIT@cluster0.wtedshj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((error)=>{
    console.log(error)
})

const expenseSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    amount:{
        type: Number,
        required: true
    }
})
const Expense = mongoose.model("Expense", expenseSchema); 


app.post("/post",async (req,res)=>{
  try {
       const {title,amount}=req.body;
       const NewExpense= new Expense({
           title,
           amount
       })
       await NewExpense.save();
      res.json({message: "Expense created successfully", expense: NewExpense});
  } catch (error) {
      res.send({message: "Error creating expense", error: error.message});     
  }
})




app.get("/expense",async (req, res) => {
  try {
     const expenses = await Expense.find();
     res.json({message: "Expenses retrieved successfully", expenses});
  } catch (error) {
     res.json({message: "Error retrieving expenses", error: error.message});
  }
});

app.delete("/delete/:id",async (req, res) => {
    try {
        const { id } = req.params;
        await Expense.findByIdAndDelete(id);
        res.json({ message: "Expense deleted successfully" });
    } catch (error) {
        res.json({ message: "Error deleting expense", error: error.message });
    }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


