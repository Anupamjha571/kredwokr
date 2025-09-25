import React from 'react'
import right from "../assets/right.svg"

const Heading = ({heading}) => {
  return (
     <div className="flex items-center ">
        <img src={right} className='pr-4'/>
      <h4 className='flex text-[ #3B3E43] text-[14px] '> {heading}  </h4>
     
    </div>
  )
}

export default Heading