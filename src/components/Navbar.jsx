import React from 'react'
import Logo from '../logo.png'
import { Link } from 'react-router-dom'
function Navbar({ user, handleLogout }) {
  return (
    <div className='flex justify-between px-5 items-center border'>
      <div className='flex items-center space-x-8 pl-3 py-1'>
        {/* <img className='w-[50px]' src={Logo} alt="" /> */}
        <div className='h-10 w-10 text-3xl'>&#127916;</div>
        <Link to="/" className='text-black-600 text-xl font-bold'>Home</Link>
        <Link to="/watchlist" className='text-black-600 text-xl font-bold'>WatchList</Link>
      </div>
      <div>
        {user ? (
          <div><span className='font-bold text-xl m-1'>Hi, {user.name}</span>
            <button className='bg-[#7F76B5] text-white font-bold text-xl m-1 px-4 py-2 rounded-lg hover:cursor-pointer ' onClick={handleLogout}>Logout</button></div>
        ) : (
          <Link className='bg-[#7F76B5] text-white font-bold text-xl px-4 py-2 rounded-lg hover:cursor-pointer ' to="/login">Login</Link>
        )}
      </div>
    </div>
  )
}

export default Navbar