import React from 'react'

function Pagination({handlePrev,handleNext,pageNo}) {
  return (
    <div className='bg-gray-400 p-4 mt-8 flex justify-center items-center gap-8'>
        <div onClick={handlePrev} className='hover:scale-110 duration-300 hover:cursor-pointer'><i class="fa-solid fa-arrow-left-long"></i></div>
        <div className='font-bold'>{pageNo}</div>
        <div onClick={handleNext} className='hover:scale-110 duration-300 hover:cursor-pointer'><i class="fa-solid fa-arrow-right-long"></i></div>
    </div>
  )
}

export default Pagination