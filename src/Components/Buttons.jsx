import React from 'react'

const Buttons = ({movie,setMovies}) => {
  return (
    <div className='py-3 px-3 flex gap-3 justify-center flex-wrap'>
         <button  onClick={()=>setMovies(movie)} className='px-4 py-2 bg-red-500 text-white rounded-md'>All</button>
      <button onClick={()=>setMovies(movie.filter((items)=>items.category === "Action") )} className='px-4 py-2 bg-lime-600 text-white rounded-md '>Action</button>
      <button onClick={()=>setMovies(movie.filter((items)=>items.category === "Animation") )} className='px-4 py-2 bg-amber-500 text-white rounded-md'>Animation</button>
      <button onClick={()=>setMovies(movie.filter((items)=>items.category === "Sci-Fi") )} className='px-4 py-2 bg-sky-500 text-white rounded-md'>Sci-Fi</button>
      <button onClick={()=>setMovies(movie.filter((items)=>items.category === "Horror") )} className='px-4 py-2 bg-indigo-500 text-white rounded-md'>Horror</button>
      <button onClick={()=>setMovies(movie.filter((items)=>items.category === "Thriller") )} className='px-4 py-2 bg-purple-500  text-white rounded-md'>Thriller</button>
      <button onClick={()=>setMovies(movie.filter((items)=>items.category === "Drama") )} className='px-4 py-2 bg-rose-500 text-white rounded-md'>Drama</button>
    </div>
  )
}

export default Buttons
