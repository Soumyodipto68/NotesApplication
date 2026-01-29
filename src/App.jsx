import React from 'react'
import { useState } from 'react';

const App = () => {
  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState("")

  const submitHandeler = (e)=>{
    e.preventDefault()
    console.log("Form Submitted");
    setTitle("")
    setDetails("")
  }
 
 
  return (
    <div className='w-full min-h-screen bg-black text-white'>
      <h1 className='text-center text-7xl font-semibold'>Make Your Notes</h1>
      <form onSubmit={(e)=>{
        submitHandeler(e)
      }}
        className='flex flex-col justify-between gap-5 items-center p-10'>
        <input 
        className='px-5 py-5 text-3xl border-none focus:outline-none focus:border-b-4 bg-gray-900 w-4/5 rounded-lg'
        type="text" 
        placeholder='Enter Notes Heading...' 
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />
        <textarea
        className='px-5 py-5 text-xl border-none focus:outline-none resize-none bg-gray-900 h-60 w-4/5 rounded-lg'
        type="text" 
        placeholder='Enter Notes Details...' 
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        />
        <button className='bg-blue-700 rounded-lg px-3 py-2 w-4/5 h-15' >Add Notes</button>
      </form>

      <div className='ml-45'>
        <h1 className='text-4xl font-semibold mb-4'>Your Notes</h1>
        <div className='gap-5 flex flex-col md:flex-row md:flex-wrap'>          
          <div className='h-42 w-62 bg-amber-200'></div>
          <div className='h-42 w-62 bg-amber-200'></div>
        </div>
      </div>

    </div>
  )
}

export default App