import React from 'react'
import LeftContent from './leftContent'
import RightContent from './rightContent'

const page1Content = (props) => {
  console.log(props.user);
  return (
    <div className=' h-[90vh] w-full px-6 py-6 flex gap-6'>
        <LeftContent/>
        <RightContent user={props.user}/>
    </div>
  )
}
export default page1Content;