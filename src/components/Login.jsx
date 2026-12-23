import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login({setUser}) {
    let [username,setUsername]=useState('')
    const navigate =useNavigate()
    const handleSubmit = (e)=>{
        e.preventDefault()
        if (!username.trim()){
            return
        }
        const userData={
            name:username.trim()
        }
        localStorage.setItem('movieUser',JSON.stringify(userData))
        setUser(userData)
        navigate('/')

    }
  return (
    
    <div className='flex items-center justify-center m-5'>
        <form className='flex flex-col items-center justify-center gap-5' onSubmit={handleSubmit} action="">
            <h2 className='font-bold text-2xl text-[#7F76B5] underline'>Login</h2>
            <input className='border rounded p-2' type="text" placeholder='Enter your name' value={username} onChange={(e)=>setUsername(e.target.value)} />
            <button className=' hover:cursor-pointer bg-[#7F76B5] text-white font-bold text-xl px-4 py-2 rounded-lg ' type="submit">Sign In</button>
        </form>
    </div>
  )
}

export default Login