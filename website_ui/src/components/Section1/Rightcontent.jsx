import React from 'react'
import Rightcard from './Rightcard'


const Rightcontent = (props) => {
  return (
    <div id='right' className=' h-full w-2/3 p-5 flex flex-nowrap gap-6 rounded-3xl overflow-x-auto'>
{props.users.map(function(elem ,idx){
    return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag} />
})}
    </div> 
  )
}

export default Rightcontent