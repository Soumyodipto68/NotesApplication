import React from 'react'
import { useState } from 'react';
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState([])

  const submitHandeler = (e)=>{
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({title, details})
    setTask(copyTask)
    console.log(copyTask);
    
    console.log("Form Submitted");
    setTitle("")
    setDetails("")
  }
 
  const deleteNotes = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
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
        <div className='gap-5 flex flex-col md:flex-row md:flex-wrap relative'>          
         { task.map(function(elem,idx){
            return <div key={idx} className=' relative h-42 w-62 bg-amber-300 rounded-lg p-3 text-black'>
               <button className="absolute top-2 right-2 z-10 cursor-pointer" 
               onClick={()=>{deleteNotes(idx)}}>
                        <X size={24} className="text-black" />
               </button>
              <h3 className='text-3xl text-black leading-snug font-semibold gap-2'>{(() => {
                               const words = elem.title.split(" ");
                                return words.slice(0,2).join(" ") + (words.length > 2 ? "..." : "");
                          })()}</h3>
              <p className='text-wrap leading-8 gap-2'>
                          {(() => {
                               const words = elem.details.split(" ");
                                return words.slice(0, 10).join(" ") + (words.length > 10 ? "..." : "");
                          })()}
              </p>

            </div>
         })} 
        </div>
      </div>
    </div>
  )
}

export default App