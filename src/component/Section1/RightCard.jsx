import React from 'react'
import RightCardContent from './RightCardContent';
const RightCard = (props) => {
  // console.log(props.color);
  return (
    <div className='relative h-full w-80 rounded-4xl shrink-0 overflow-hidden'>
          <img className='absolute rounded-4xl object-cover h-full' src={props.img} alt="" />
        <RightCardContent Tag={props.Tag} id={props.id} color={props.color}/>
        </div>
  )
}
export default RightCard;