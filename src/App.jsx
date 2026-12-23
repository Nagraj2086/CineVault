import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Movies from './components/Movies'
import WatchList from './components/WatchList'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Banner from './components/Banner'
import Pagination from './components/Pagination'
import Login from './components/Login'

function App() {
  let [watchlist, setWatchList] = useState([])

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('movieUser')
    return saved ? JSON.parse(saved):null
  })

  let handleLogout = () => {
    localStorage.removeItem('movieUser')
    setUser(null)
  }
  let handleAddtoWatchList = (e) => {
    let newWatchList = [...watchlist, e]
    localStorage.setItem('movieApp', JSON.stringify(newWatchList))
    setWatchList(newWatchList)
    console.log(watchlist)
  }
  let handleRemovetoWatchList = (e) => {
    let filteredWatchList = watchlist.filter((m) => {
      return m.id != e.id
    })
    localStorage.setItem('movieApp', JSON.stringify(filteredWatchList))
    setWatchList(filteredWatchList)
    console.log(watchlist)
  }
  useEffect(() => {
    let moviesfromlocalstorage = localStorage.getItem('movieApp')
    if (!moviesfromlocalstorage) {
      return
    }
    setWatchList(JSON.parse(moviesfromlocalstorage))
  }, [])

  return (
    <div>
      <BrowserRouter>
        <Navbar user={user} handleLogout={handleLogout} />

        <Routes>
          <Route path='/' element={<><Movies handleAddtoWatchList={handleAddtoWatchList} handleRemovetoWatchList={handleRemovetoWatchList} watchlist={watchlist} /></>} />
          <Route path='/watchlist' element={user ? (<WatchList watchlist={watchlist} setWatchList={setWatchList} handleRemovetoWatchList={handleRemovetoWatchList} />) : (<Navigate to="/login" />)}/>
          <Route path='/login' element={<Login setUser={setUser}/>} />
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App