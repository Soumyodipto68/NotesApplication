import React from 'react'

const App = () => {
  return (
    <div className='w-screen h-screen bg-black text-white'>
      <form className='flex flex-col justify-between gap-5 items-center p-40'>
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
    </div>
  )
}

export default App