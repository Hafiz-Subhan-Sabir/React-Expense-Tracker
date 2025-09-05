import React, { useState } from 'react'

type Expense = {
  id : number;
  title: string;
  amount: number;
  category: string;
  date: string;
  type: 'income' | 'expense'
}; 



const Dashboard: React.FC = ()=> {
  const [expense, setExpense] = useState<Expense[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const newExpense : Expense = {
    id: Date.now(),
    title,
    amount,
    category,
    date,
    type,
  };

  const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    setExpense([...expense, newExpense]);
  }
  return (
    <div className="bg-slate-300 shadow-md">
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label><input required type="text" value={title} onChange={(e)=> setTitle(e.target.value)}/>
        <label htmlFor="amount">Amount</label><input required type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))}/>
        <label htmlFor="category">Category</label><input required type="text" value={category} onChange={(e)=> setCategory(e.target.value)} />
        <label htmlFor="type">Expense</label><input type="radio" required value={"expense"} checked={type === 'expense'} onChange={()=> setType("expense")}/>
        <label htmlFor="type">Income</label><input type="radio" required value={"income"} checked={type === "income"} onChange={()=> setType("income")}/>
        <label htmlFor="date">Date</label><input type="date" required value={date} onChange={(e)=> setDate(e.target.value)}/>
        <button type='submit'>Add {type}</button>
      </form>
      <ul>
        {expense.map((e)=>(
          <li key={e.id}>
            {e.title} - {e.category} - {e.amount} - {e.type} - {e.date}
          </li> 
        ))}
      </ul>
    </div>
  )
}

export default Dashboard