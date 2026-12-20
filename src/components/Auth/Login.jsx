import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (evt) => {
    evt.preventDefault();
    handleLogin(email,password);
    setEmail("");
    setPassword("");
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <form 
        onSubmit={(evt) => {
        submitHandler(evt);
        }}
         className='flex flex-col items-center justify-center'
        >
          <input 
          required 
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          className='outline-none border-2 border-emerald-600 rounded-full py-3 px-5 text-xl placeholder:text-gray-400' type="email" placeholder='Enter your Email' 
          />
          <input 
          required 
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          className='mt-3 outline-none border-2 border-emerald-600 rounded-full py-3 px-5 text-xl placeholder:text-gray-400' type="password" placeholder='Enter password'
          />
          <button className='mt-5 outline-none border-none bg-emerald-600 hover:bg-emerald-800 cursor-pointer active:scale-95 rounded-full py-3 px-5 text-xl'>Log in</button>
        </form>
      </div>
    </div>
  )
}

export default Login