import React from 'react'
import 'remixicon/fonts/remixicon.css'
const Rightcardcontent = (props) => {
  return (
         
            <div className='absolute top-0 left-0 h-full w-full flex flex-col justify-between p-10'>
            <h2 className='text-xl font-bold bg-white flex justify-center items-center  h-10 w-10 rounded-full mb-45'>{props.id+1}</h2>
            <div>
                <p className='text-lg  leading-relaxed text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis maxime magnam odio nostrum ducimus sed.</p>
            </div>
            <div className='flex justify-between' >
                <button className='bg-blue-600 text-white font-medium px-6 py-1 rounded-full text-lg'>{props.tag}</button>
                <button className='bg-blue-600 text-white font-medium px-4 py-3 rounded-full text-lg'><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>
       
    
  )
}

export default Rightcardcontent