import React from 'react'

const Card = ({title , catagory, poster}) => {
  return (
    <div className='w-[220px] rounded bg-white/50 backdrop-blur-[30px] p-2 hover:scale-[1.03] transition-all'>
      <div className='w-full h-[270px] rounded border border-black'>
         <img className='w-full h-full' src={poster} alt="" />
      </div>
      <div className='text-center py-3'>
        <p>{title}</p>
        <p>{catagory}</p>
      </div>
    </div>
  )
}

export default Card
