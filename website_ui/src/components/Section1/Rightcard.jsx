import React from 'react'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {
  return (
     <div className=' h-full bg-red-500  shrink-0 overflow-hidden relative rounded-4xl w-70'>
        <img src={props.img} alt="" className='h-full w-full object-cover' />
         <Rightcardcontent  id={props.id} tag={props.tag}/>
        </div>
  )
}

export default Rightcard