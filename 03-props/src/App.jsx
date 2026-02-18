import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Naman' age={22}/>
      <Card user='Aditya' age={22}/>
      <Card user ='Raghav' age={22}/>
      <Card user='Sahil' age={22}/>
    </div>
  )
}

export default App