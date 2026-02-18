import {React, useState} from 'react'

const App = () => {

const [num, setNum] = useState(10)
const btnClicked = ()=>{
console.log("Button Clicked");

// react does not re render if the value of state is same as previous value
setNum(num)
// works asynchronously
setNum(num+1)
console.log(num);
}



const [obj,setObj] = useState({user:"naman",age:22})
const UpdateObj = ()=>{
  console.log("Object Button Clicked");
  console.log("User: "+obj.user);
  console.log("Age: "+obj.age);

  const newObj = {...obj} // we create copy of obj because react might see old state and new state as same and then it might not re render the component
  newObj.user = "Naman Jain"
  setObj(newObj)

}




const [arrObj, setArrObj] = useState([10,20,30])

const UpdateArrObj = ()=>{
  console.log("Array Object Button Clicked");
  const newArrObj = [...arrObj]
  newArrObj.push(55)
  setArrObj(newArrObj)

}


const [elem, setElem] = useState(10)
const batchUpdate = ()=>{
 
  setElem(elem+1)
  setElem(elem+1)
  setElem(elem+1)
// ABOVE WILL only update once because it is happening so quickly that react batches the update and only see the last update and only update it once
  setElem(prev=>prev+1)
  setElem(prev=>prev+1)
  setElem(prev=>prev+1)
// ABOVE WILL update 3 times because we are using functional update and it will see each update as different and update it accordingly


}




  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>Click</button>
<br />
<br /><br />
      <div>
        <h1>{obj.user}</h1>
        <h1>{obj.age}</h1>
        <button onClick={UpdateObj}>Object Button</button>
      </div>


      <div>
        <h1>{arrObj}</h1>
        <button onClick={UpdateArrObj}>Click</button>
      </div>


      <div>
        <h1>{elem}</h1>
      <button onClick={batchUpdate}>Click</button>
      </div>

    </div>
  )
}

export default App