import React, { useState } from 'react'

const Header = (props) => {

  // const [username, setUsername] = useState('');

  // if(!data) {
  //   setUsername('Admin');
  // }else {
  //   setUsername(data.name)
  // }

  const logOutUser = () => {
    localStorage.setItem('loggedInUser','');
    props.changeUser('');
  }

  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'>username 👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600 hover:bg-red-800 text-lg font-medium px-5 py-2 rounded-sm cursor-pointer active:scale-95'>Log Out</button>
    </div>
  )
}

export default Header