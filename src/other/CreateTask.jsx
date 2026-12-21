import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthProvider';

const CreateTask = () => {

  const [userData,setUserData] = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [category, setCategory] = useState('');

  const [newTask, setNewTask] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();

    setNewTask({taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:false,completed:false});

    const data = userData;

    data.forEach(function(elem) {
      if(assignTo == elem.name) {
        elem.tasks.push(newTask);
      }
    })

    setUserData(data);
    
    setTaskTitle('');
    setTaskDate('');
    setTaskDescription('');
    setAssignTo('');
    setCategory('');
  }

  return (
    <div>
      
        <form 
        onSubmit={(e) => {
          submitHandler(e);
        }} 
        className='flex w-full flex-wrap p-10 mt-10  rounded-2xl bg-[#1C1C1C] items-start justify-between'
        >

          <div className='w-2/5'>

            <div>
              <h3>Task Title</h3>
              <input 
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value);
              }}
              type="text" 
              placeholder='Make a UI design'
              className="border-2 border-white rounded-lg p-2 w-full bg-transparent text-white mt-1"
              />
            </div>

            <div>
              <h3 className='mt-2'>Date</h3>
              <input 
              value={taskDate}
              onChange={(e) => {
                setTaskDate(e.target.value);
              }}
              type="date" 
              className="mt-1 border-2 border-white rounded-lg p-2 w-full bg-transparent text-white"
              />
            </div>

            <div>
              <h3 className='mt-2'>Assign To</h3>
              <input 
              value={assignTo}
              onChange={(e) => {
                setAssignTo(e.target.value);
              }}
              type="text" 
              placeholder='employee name' 
              className="mt-1 border-2 border-white rounded-lg p-2 w-full bg-transparent text-white"
              />
            </div>
            
            <div>
              <h3 className='mt-2'>Category</h3>
              <input 
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              type="text" 
              placeholder='design,dev, etc'
              className="mt-1 border-2 border-white rounded-lg p-2 w-full bg-transparent text-white"
              />
            </div>

          </div>

          <div className='w-2/5 flex flex-col '>
            <h3>Description</h3>
            <textarea 
            value={taskDescription}
              onChange={(e) => {
                setTaskDescription(e.target.value);
              }}
            className='bg-transparent border-2 border-white rounded-lg mt-1 p-2 h-56'>
            </textarea>
            <button className='bg-emerald-400 hover:bg-emerald-900 mt-3 rounded-lg py-3 cursor-pointer active:scale-95'>Create Task</button>
          </div>
          
        </form>
        
    </div>
  )
}

export default CreateTask