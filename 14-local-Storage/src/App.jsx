import {React,useState} from 'react'


const App = () => {

   const [user, setUser] = useState({
    name:'John Doe',
    age:30,
    city:'New York'
   })

   localStorage.setItem('user',JSON.stringify(user))

      const detele = () => {
        localStorage.removeItem('user')
        setDisp('')
        
      }

  const [disp, setDisp] = useState('')


  return (
    <div>
      <div>
        
        <h1>{disp.name}</h1>
        <h1>{disp.age}</h1>
        <h1>{disp.city}</h1>
      </div>
      <button onClick={()=>{
        setDisp(JSON.parse(localStorage.getItem('user')))
      }}>Display</button>


      <button onClick={()=>{
        detele()
      }}>Delete</button>
    </div>
    
  )
}

export default App