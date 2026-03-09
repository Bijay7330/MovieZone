import React from 'react'
import Card from './Card'


const Main = ({movie}) => {
  return (
    <div className='flex flex-wrap gap-4 w-[80%] m-auto mt-4 justify-center py-3'>
      {
        movie.map((items,index)=><Card key={index}  title={items.title} poster={items.poster_path} catagory={items.category} />)
      }
    </div>
  )
}

export default Main
