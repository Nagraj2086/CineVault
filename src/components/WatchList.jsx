import React, { useEffect, useState } from 'react'
import genres from '../Utility/genre.js'
function WatchList({ watchlist,setWatchList,handleRemovetoWatchList }) {
  let [search,setSearch]=useState('')
  let [genrelist,setGenrelist]=useState(['All Genres'])
  let [curr,setCurr]=useState('All Genres')
  let handleSearch=(e)=>{
    setSearch(e.target.value)
  }
  let sortIncreasing =()=>{
    let sortedInc=watchlist.sort((moveA,moveB)=>{
      return moveA.vote_average - moveB.vote_average
    })
    setWatchList([...sortedInc])
  }
  let sortDecreasing =()=>{
    let sortedDnc=watchlist.sort((moveA,moveB)=>{
      return moveB.vote_average - moveA.vote_average
    })
    setWatchList([...sortedDnc])
  }
  useEffect(()=>{
    let temp=watchlist.map((e)=>{
      return genres[e.genre_ids[0]]
    })
    temp=new Set(temp)

    setGenrelist(['All Genres',...temp])
  },[watchlist])
  console.log(genrelist)
  let handleFilter=(e)=>{
    setCurr(e)
  }
  return (
    <>
      <div className='flex justify-center items-center gap-3 mt-5 font-bold'>
        {genrelist.map((e)=>{
          return <div onClick={()=>handleFilter(e)} className={curr===e? 'bg-blue-400 hover:cursor-pointer p-2 rounded-lg text-center': 'bg-gray-400 hover:cursor-pointer text-white p-2 rounded-lg text-center'}>{e}</div>
        })}
        
        
        
      </div>
      <div className='flex justify-center my-5'>
        <input onChange={handleSearch} value={search} type="text" className='h-[3rem] w-[18rem] bg-gray-200 px-4 outline-None' placeholder='Search Movies' />
      </div>
      <div className='overflow-hidden rounded-lg border border-gray-200 m-8'>
        <table className='w-full text-gray-500 text-center'>
          <thead className='bg-gray-200 border-b-2'>
            <tr>
              <th>Name</th>
              <th className='flex items-center justify-center '>
                <div onClick={sortIncreasing}><i class="fa-solid fa-arrow-up-long"></i></div>
                <th>Ratings</th>
                <div onClick={sortDecreasing}><i class="fa-solid fa-arrow-down-long"></i></div>
              </th>
              <th>Popularity</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {watchlist && watchlist.length > 0 ? (
              watchlist.filter((e)=>{
                if (curr==='All Genres'){
                  return true
                }else{
                  return genres[e.genre_ids[0]]==curr;
                }
              }).filter((e)=>{
                return e.title.toLowerCase().includes(search.toLowerCase())
              }).map((e) => (
                <tr key={e.id} className='border border-gray-200'>
                  <td className='flex items-center px-4 py-4'>
                    <img
                      className='w-[6rem] h-[5rem] mx-4 object-cover rounded'
                      src={`https://image.tmdb.org/t/p/original/${e.poster_path}`}
                      alt={e.original_title}
                    />
                    <p>{e.original_title}</p>
                  </td>
                  <td>{e.vote_average}</td>
                  <td>{e.popularity}</td>
                  <td>{genres[e.genre_ids[0]]}</td>
                  <td
                    onClick={() => handleRemovetoWatchList(e)}
                    className='text-red-400 cursor-pointer hover:text-red-600'
                  >
                    Delete
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan='5' className='text-center py-6 text-gray-500'>
                  No Wish List So Far
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </>
  )
}

export default WatchList