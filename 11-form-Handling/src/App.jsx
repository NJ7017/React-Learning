import React from 'react'

const App = () => {

  const submitHandler = (e)=>{
    e.preventDefault()
    console.log('Form Submitted')
  }


  return (
    <div className='bg-gray-100 w-full h-screen flex items-center justify-center'>
      
      <form onSubmit={(e)=>submitHandler(e)} className='w-80 h-96 bg-white flex flex-col justify-between rounded-2xl shadow-lg border border-gray-200 p-8'>
        
        <div className='flex flex-col gap-6 w-full'>
          <div className='flex flex-col gap-2'>
            <label className='font-medium text-gray-700' htmlFor="firstName">First Name</label>
            <input 
              className='text-center border border-gray-300 rounded-md p-2 focus:outline-none focus:border-red-400' 
              id="firstName" 
              type="text" 
              placeholder='Enter First Name' 
            />
          </div>
          
          <div className='flex flex-col gap-2'>
            <label className='font-medium text-gray-700' htmlFor="lastName">Last Name</label>
            <input 
              className='text-center border border-gray-300 rounded-md p-2 focus:outline-none focus:border-red-400' 
              id="lastName" 
              type="text" 
              placeholder='Enter Last Name' 
            />
          </div>
        </div>

        <button  className='bg-red-400 hover:bg-red-500 text-white font-semibold rounded-2xl w-full h-10 hover:shadow-lg hover:cursor-pointer'>
          Submit
        </button>

      </form>
    </div>
  )
}

export default App