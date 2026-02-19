import {React,useState} from 'react'
import {X} from 'lucide-react'
const App = () => {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [notes, setNotes] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()

    const newNotes = [...notes]
    newNotes.push({title,description})
    setNotes(newNotes)

    console.log(notes)

    setTitle('')
    setDescription('')


  }

  const deleteNote = (idx) =>{
    const copyNote = [...notes]
    console.log(copyNote[idx])
    copyNote.splice(idx,1) //  it will start removing elem from index idx and only delete 1
    setNotes(copyNote)
  }
  return (
    <div className='bg-black w-full lg:flex lg:h-screen lg:overflow-hidden text-white'>
      
      {/* Left Section */}
      <div className='lg:w-3/5 lg:flex lg:flex-col  lg:h-screen min-h-screen border-b-2 lg:border-b-0 lg:border-r-2 border-white'>
          <form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-col p-5 md:p-20 items-center gap-5 h-full'>
            <h1 className='text-4xl font-bold'>Add Note</h1>
            <div className='flex flex-col items-center h-[90%]  w-full gap-7 p-5'>
              <input 
                className='text-center border-white border w-full rounded-2xl p-5' 
                type="text" 
                id="title" 
                value={title}
                onChange={(e)=>{
                  setTitle(e.target.value)
                }}
                placeholder='Enter the Title '/>

              <textarea 
                className='border-white  border w-full  rounded-2xl p-5 h-70 ' 
                name="description" 
                id="description" 
                placeholder='Write Description'
                value={description}
                onChange={(e)=>{
                  setDescription(e.target.value)
                }}/>

              <button className='flex justify-center items-center bg-gray-50 rounded-full text-black w-full h-12  hover:cursor-pointer hover:bg-gray-200'>Add Note</button>
            </div>
          </form>
      </div>

      {/* Right Section */}
      <div className='lg:w-2/5 lg:border-l-2 lg:h-screen p-10 overflow-auto scrollbar-hide'>
              <h1 className='text-4xl font-bold'>Recent Notes</h1>
              <div className='flex flex-wrap items-start justify-start  gap-5 mt-6'>

                {notes.map((elem,idx)=>{
                  return <div key={idx} className='flex justify-between flex-col items-start overflow-auto scrollbar-hide relative  py-9  px-4 h-52 w-40 rounded-xl  text-black bg-cover bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
                    <h2 onClick={()=>{
                      deleteNote(idx)
                    }} className=' absolute top-5 right-5  p-1 rounded-full  hover:cursor-pointer active:scale-95 hover:bg-red-200'><X  strokeWidth={3} size={20} color='red' /></h2>
                    <div>
                      <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                    <p className='mt-2 leading-tight font-medium text-gray-600'>{elem.description}</p>

                    </div>
                  </div>

                })}

              </div>
      </div>

    </div>
  )
}

export default App