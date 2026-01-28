import React from 'react'

const App = () => {
  const submitHandeler = (e)=>{
    e.preventDefault()
    console.log("Form Submitted");
  }
  return (
    <div className='w-screen h-screen bg-black text-white'>
      <h1 className='text-center text-7xl font-semibold'>Make Your Notes</h1>
      <form onSubmit={(e)=>{
        submitHandeler(e)
      }}
        className='flex flex-col justify-between gap-5 items-center p-10'>
        <input 
        className='px-5 py-5 text-3xl border-none focus:outline-none focus:border-b-4 bg-gray-900 w-4/5 rounded-lg'
        type="text" 
        placeholder='Enter Notes Heading...' 
        />
        <textarea
        className='px-5 py-5 text-xl border-none focus:outline-none resize-none bg-gray-900 h-60 w-4/5 rounded-lg'
        type="text" 
        placeholder='Enter Notes Details...' 
        />
        <button className='bg-blue-700 rounded-lg px-3 py-2 w-4/5 h-15' >Add Notes</button>
      </form>

      <div className='flex flex-wrap p-10'>
        <div className='bg-white rounded-lg h-32 w-32 items-center justify-center flex'>
        </div>
      </div>

    </div>
  )
}

export default App