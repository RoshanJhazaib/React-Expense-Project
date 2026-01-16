import React from 'react'
import { useState } from 'react'

function ExpenseForm({addExpenses}) {

    const [title,setTitle] = useState("");
    const [amount,setAmount] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!title || !amount){
            alert("Please Fill All The Flied");
        }

        const newExpenses = {
            id:Date.now(),
            title,
            amount:parseFloat(amount)
        }

         addExpenses(newExpenses);
         setTitle("");   
         setAmount("");   
    }

    const handleTitle =(e) => {
        setTitle(e.target.value);
    }

     const handleAmount =(e) => {
        setAmount(e.target.value);
    }

  return (
    <div>
       <div className='expense-form'>
    <h2>Add New Expense</h2>
    <form onSubmit={handleSubmit}>
      <input type="text" value={title} onChange={handleTitle} placeholder="Title" />
      <input type="number" value={amount} onChange={handleAmount} placeholder="Amount" />
     
      <button type="submit">Add Expense</button>
    </form>
  </div>

    </div>
  )
}

export default ExpenseForm
