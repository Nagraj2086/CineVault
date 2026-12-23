import React from 'react'

function MovieCard({e,posterpath,original_title,handleAddtoWatchList,handleRemovetoWatchList,watchlist}) {
  function isContain(e){
    for (let i=0;i<watchlist.length;i++){
      if(watchlist[i].id===e.id){
        return true
      }
    }
    return false
  }
  return (
    <div className='h-[40vh] w-[167px] bg-center bg-cover rounded-xl flex flex-col justify-between items-end hover:scale-110 duration-300 hover:cursor-pointer' style={{backgroundImage:`URL(https://image.tmdb.org/t/p/original/${posterpath})`}}>
        {isContain(e)? ( <div onClick={()=>handleRemovetoWatchList(e)} className='bg-gray-100 rounded-lg text-m m-1 text-red-500'>&#10060;</div> ):(<div onClick={()=>handleAddtoWatchList(e)} className='bg-gray-100 rounded-lg text-lg m-1 text-red-500 w-6 h-6 flex items-center justify-center font-bold '>&#10003;</div>)}
        
        <div className='bg-gray-900/60 p-2 text-center font-bold text-white rounded-xl w-full'>{original_title}</div>
    </div>
  )
}

export default MovieCard

