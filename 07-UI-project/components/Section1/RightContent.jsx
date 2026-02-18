import React from 'react'
import RightCard from './RightCard'
const RightContent = (props) => {
  return (
    <div id='right' className='flex flex-nowrap overflow-x-auto gap-10 h-full p-6 w-2/3 bg-grey-600'>
        {/* <RightCard/>
        <RightCard/>
        <RightCard/> */}

        {props.users.map(function(elem,idx){
          return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} />
        })}

    </div>
  )
}

export default RightContent