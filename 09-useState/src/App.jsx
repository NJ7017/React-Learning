import React, { use, useState } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [userName, setUserName] = useState('None')
  function changeA(){
    setA(a+1)
    setUserName('Naman ')
  }


  const [counter,setCounter] = useState(0)

  const Increase = ()=>{
    setCounter(counter+1)
  }
  const Decrease =()=>{
    setCounter(counter-1)
  }





  return (
    <div>
      <h1>value of a is {a}</h1>
      <h1>userName is {userName}</h1>
      <button onClick={changeA}>Change A</button>


      <div >
        <div>{counter}</div>
        <button onClick={Increase}>Increase</button>
        <button onClick={Decrease}>Decrease</button>
      </div>
    </div>
  )
}

export default App