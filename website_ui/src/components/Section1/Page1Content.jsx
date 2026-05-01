import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1Content = (props) => {
  return (
    <div className=' p-10 flex items-center justify-between h-[90vh]  gap-10'>
     <Leftcontent/>
     <Rightcontent users={props.users}/>
    </div>
  )
}

export default Page1Content