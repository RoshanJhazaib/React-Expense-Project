import React from 'react'
import ExpenseItem from './ExpenseItem'


function ExpenseList({expenses,onDelete}) {

    if(expenses.length === 0){
        return <p className='no-expense'>No Expense Yet</p>
    }

  return (
    <div>
      <div className='expense-list'>
    <h2>Expenses</h2>
  </div>
   {expenses.map((item,index)=>(

     <ExpenseItem key={index} item={item} onDelete={onDelete}/>
   ))}
    </div>
  )
}

export default ExpenseList
