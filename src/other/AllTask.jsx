import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const AllTask = () => {

    const [userData,setUserData] = useContext(AuthContext);

  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 rounded-2xl'>

        <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='text-xl font-mediun w-1/5'>Employee Name</h2>
            <h3 className='text-xl font-mediun w-1/5'>New Task</h3>
            <h5 className='text-xl font-mediun w-1/5'>Active Task</h5>
            <h5 className='text-xl font-mediun w-1/5'>Completed</h5>
            <h5 className='text-xl font-mediun w-1/5'>Failed</h5>
        </div>

        <div className='overflow-auto'>
            {userData.map(function(elem,idx){
                return <div key={idx} className=' mb-2 py-2 px-4 flex justify-between rounded'>
                    <h2 className='text-xl font-mediun w-1/5 '>{elem.name}</h2>
                    <h3 className='text-xl font-mediun w-1/5 text-blue-600'>{elem.taskCounts.newTask}</h3>
                    <h4 className='text-xl font-mediun w-1/5 text-yellow-400'>{elem.taskCounts.active}</h4>
                    <h4 className='text-xl font-mediun w-1/5 text-green-600'>{elem.taskCounts.completed}</h4>
                    <h5 className='text-xl font-mediun w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>
                </div>
            })}
        </div>
    </div>
  )
}

export default AllTask