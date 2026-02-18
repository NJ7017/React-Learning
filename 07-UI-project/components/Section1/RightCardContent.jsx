import React from 'react'
import { ArrowRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center font-bold text-2xl'>{props.id+1}</h2>
            <div>
              <p className='text-lg leading-normal text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo, deleniti?</p>
              <div className='flex  items-center ' >
                <button className='mt-2 bg-blue-600 font-semibold text-white px-7 py-3 rounded-full '>{props.tag} </button>
                <button className='mt-2 bg-blue-600 font-semibold text-white px-3 py-3 rounded-full '> <ArrowRight size={17}/> </button>
                <button></button>
              </div>
            </div>
        </div>
  )
}

export default RightCardContent