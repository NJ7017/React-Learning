import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className=' shrink-0 h-full w-80 relative rounded-4xl '>
        <img className=' h-full w-full object-cover brightness-65 rounded-4xl' src={props.img} alt="" />
        <RightCardContent id={props.id} tag={props.tag} />
    </div>
  )
}

export default RightCard