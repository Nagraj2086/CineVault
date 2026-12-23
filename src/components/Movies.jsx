import React, { useEffect, useState } from 'react'
import MovieCard from './MovieCard'
import axios from 'axios'
import Pagination from './Pagination'
import Banner from './Banner'

function Movies({ handleAddtoWatchList, handleRemovetoWatchList, watchlist }) {
  const [movies, setMovies] = useState([])
  const [pageNo, setPageNo] = useState(1)
  const handlePrev = () => {
    if (pageNo === 1) {
      setPageNo(1)
    }
    else {
      setPageNo(pageNo - 1)
    }
  }

  const handleNext = () => {

    setPageNo(pageNo + 1)
  }
  useEffect(() => {
    axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=148a4c9b4778afdfe89cd27802cbe769&language=en-US&page=${pageNo}`).then(function (res) {
      setMovies(res.data.results)
      console.log(res.data.results)
    })
  }, [pageNo])
  return (
    <div>
      <Banner movie={movies[0]}/>
      <div className='p-5'>
        <div className='text-xl text-center m-5 font-bold'>Trending Movies</div>
        <div className='flex flex-row flex-wrap justify-evenly gap-5' >

          {movies.map((e) => {
            return <MovieCard key={e.id} posterpath={e.poster_path} original_title={e.original_title} handleAddtoWatchList={handleAddtoWatchList} handleRemovetoWatchList={handleRemovetoWatchList} e={e} watchlist={watchlist} />
          })}
        </div>
        <Pagination pageNo={pageNo} handlePrev={handlePrev} handleNext={handleNext} />
      </div>
    </div>

  )
}

export default Movies