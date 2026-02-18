import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-6 px-16'>
     <button className='bg-black text-white px-6 py-2 uppercase rounded-full text-sm'>Target Audience</button> 
      <button className='bg-gray-200 px-6 py-2 uppercase rounded-full tracking-wider text-sm'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar