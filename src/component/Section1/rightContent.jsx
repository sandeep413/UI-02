import React from 'react'
import RightCard from './RightCard';
const rightContent = (props) => {
  console.log(props.user)
  return (
    <div id='right' className='h-full w-2/3  px-6 py-6 flex flex-nowrap gap-2 overflow-x-auto'>

      {props.user.map(function(elem,idx){
        return <RightCard key= {idx} id={idx} color={elem.color} img={elem.img} Tag={elem.Tag}/>
      })}

        </div>
  )
}
export default rightContent;