import React from 'react'

const btnClick = () => {
  console.log("Button clicked")
}

const mouseEntered = () => {
  console.log("Mouse Entered");
}

const mouseMoved = () => {
  console.log("Mouse Moving");

}

const inputChanging = (val) => {
  console.log(val)
}

const boxMouseMove = (val)=>{
  console.log(val.clientX, val.clientY)}


const pageScroll = (val) => {
  console.log("page scrolling Speed -> "+val.deltaY, val.deltaX) // scrool speed and direction , - for opposite
}


const App = () => {

  return (
    <div>
      <button onMouseMove={mouseMoved} onMouseEnter={mouseEntered} onClick={btnClick} >Click Here</button>
      <input
        type="text"
        onChange={function (elem) {
          console.log(elem.target.value)
        }}
      />

      <input
        type="text"
        onChange={function(elem){
          inputChanging(elem.target.value)
        }}
      />



      <div className="box" onMouseMove={function(elem){boxMouseMove(elem)}}></div>


      <div onWheel={(elem)=>{
        pageScroll(elem)
      }}>
        <div className='page1'></div>
        <div className='page2'></div>
        <div className='page3'></div>
      </div>

    </div>
  )
}

export default App