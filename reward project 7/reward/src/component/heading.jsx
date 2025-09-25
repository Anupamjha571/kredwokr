import React from 'react'
import swiggy from "../assets/swiggy.svg"
import group from "../assets/group.svg"

const Heading = () => {
  return (
    <div className='flex flex-col items-center space-y-2 w-full  p-4'>
      <div className='flex -space-x-2'>
        <img src={group} alt="Group" className='inline-block h-12 w-12 rounded-full ring-2 ring-white' />
        <img src={swiggy} alt="Swiggy" className='inline-block h-12 w-12 rounded-full ring-2 ring-white' />
      </div>
      <h4 className='text-white mt-2'>Purchase successful</h4>
      <h4 className='text-white'>1350</h4>
      <h4 className='text-green-500 bg-white border-2 border-transparent rounded-full text-center text-[12px]  w-[122px] h-[23px]'>
        You saved 150
      </h4>
    </div>
  )
}

export default Heading
