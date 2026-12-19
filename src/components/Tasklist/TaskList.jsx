import React from 'react'

const TaskList = () => {
  return (
    <div id='taskList' className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10'>
        <div className='shrink-0 h-full w-75 bg-red-400 rounded-xl p-5'>
            <div className='flex justify-between items-center '>
                <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>High</h3>
                <h4>20 feb 2024</h4>
            </div>
            
        </div>
    </div>
  )
}

export default TaskList