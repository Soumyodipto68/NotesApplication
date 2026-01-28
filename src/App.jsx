import React from 'react'

const App = () => {
  return (
    <div className='w-screen h-screen bg-gray-700 text-white'>
      <form className='flex flex-col justify-between'>
        <input 
        className=' m-20 px-5 py-5 text-3xl border-none focus:outline-none focus:border-b-4 bg-gray-600 w-4/5 rounded-lg'
        type="text" 
        placeholder='Enter Notes Heading...' 
        />
        <input
        className='ml-20 px-5 py-5 text-xl border-none focus:outline-none resize-none bg-gray-600  w-4/5 rounded-lg'
        type="text" 
        placeholder='Enter Notes Details...' 
        />
        <button className='bg-blue-700 rounded-lg px-3 py-2 ml-20 mt-10 w-30 h-20' >Add Notes</button>
      </form>
    </div>
  )
}

export default App