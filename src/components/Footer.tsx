import React from 'react'

const Footer: React.FC = ()=> {
  return (
    <div className='h-5 w-max bg-black-800 text-white font-bold my-1'>
        © { new Date().getFullYear()} Expense Tracker. All rights reserved. 
    </div>
  )
}

export default Footer; 