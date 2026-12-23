import React from 'react'
import BannerImg from '../assets/1355517.png'
import genres from '../Utility/genre.js'
function Banner({movie}) {
  if (!movie){
      return null
  }

  const imageurl=movie.poster_path ? `https://image.tmdb.org/t/p/original/${movie.poster_path}`:BannerImg
  const releaseYear=movie.release_date? movie.release_date.split('-')[0]:'N/A'
  return (
    
    <div className='h-[20vh] md:h-[70vh] bg-no-repeat bg-center bg-cover flex items-end relative ' style={{backgroundImage:`url(${imageurl})`}}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className='z-10 flex flex-col items-start text-2xl text-center w-full bg-gray-900/60 p-4 absolute '>
          <div className='text-white text-2xl md:text-4xl font-bold'>{movie.original_title}</div>
          <div className='text-gray-400 md:text-base font-'>{releaseYear} . {genres[movie.genre_ids[0]]}</div>
        </div>
    </div>
  )
}

export default Banner