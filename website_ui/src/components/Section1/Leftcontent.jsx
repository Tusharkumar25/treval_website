import React from 'react'
import Herotext from './Herotext'
import Arrow from './Arrow'

const Leftcontent = () => {
  return (
    <div className=' h-full w-1/3 px-5 flex flex-col  justify-between items-start'>
    <Herotext/>

     <Arrow/>

    </div>
  )
}

export default Leftcontent