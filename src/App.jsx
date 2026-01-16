import { useState,useEffect } from 'react'
import './App.css'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'

function App() {

  const [expenses,setExpenses] = useState([]);

  const onAddExpenses = (expense) => {
    setExpenses((prev) => [...prev,expense]);
  }

  const deleteExpenses = (id) => {
  setExpenses(prev=>prev.filter(item=>item.id !==id));  
  }

const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
 

  return (
    <>
     <div className='expense-tracker'>
  
 <ExpenseForm  addExpenses={onAddExpenses}/>
  <h3 style={{textAlign:"center"}}>Total Expenses: {total} </h3>

  <ExpenseList expenses={expenses}  onDelete={deleteExpenses} />
</div>

    </>
  )
}

export default App
