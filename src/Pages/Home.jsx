import React from 'react'
import Header from '../Components/Header'
import Buttons from '../Components/Buttons'
import Main from '../Components/Main'
import Footer from '../Components/Footer'
import { useState } from 'react'
import { movies } from '../data.js'

const Home = () => {
  const [movie, setMovies]= useState(movies)

  

  return (
    <div id='home'>
      <Header/>
      <Buttons movie={movies} setMovies={setMovies}/>
      <Main movie={movie}/>
      <Footer/>
    </div>
  )
}

export default Home
