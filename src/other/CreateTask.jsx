import React from 'react'

const CreateTask = () => {
  return (
    <div>
      
        <form className='flex w-full flex-wrap p-10 mt-10  rounded-2xl bg-[#1C1C1C] items-start justify-between'>

          <div className='w-2/5'>

            <div>
              <h3>Task Title</h3>
              <input 
              type="text" 
              placeholder='Make a UI design'
              className="border-2 border-white rounded-lg p-2 w-full bg-transparent text-white mt-1"
              />
            </div>

            <div>
              <h3 className='mt-2'>Date</h3>
              <input 
              type="date" 
              className="mt-1 border-2 border-white rounded-lg p-2 w-full bg-transparent text-white"
              />
            </div>

            <div>
              <h3 className='mt-2'>Assign To</h3>
              <input 
              type="text" 
              placeholder='employee name' 
              className="mt-1 border-2 border-white rounded-lg p-2 w-full bg-transparent text-white"
              />
            </div>
            
            <div>
              <h3 className='mt-2'>Category</h3>
              <input 
              type="text" 
              placeholder='design,dev, etc'
              className="mt-1 border-2 border-white rounded-lg p-2 w-full bg-transparent text-white"
              />
            </div>

          </div>

          <div className='w-2/5 flex flex-col '>
            <h3>Description</h3>
            <textarea name="" id="" className='bg-transparent border-2 border-white rounded-lg mt-1 p-2 h-56'></textarea>
            <button className='bg-emerald-400 hover:bg-emerald-900 mt-3 rounded-lg py-3 cursor-pointer active:scale-95'>Create Task</button>
          </div>
          
        </form>
        
    </div>
  )
}

export default CreateTask