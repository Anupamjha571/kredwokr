import React from 'react'
import search from "../assets/search.svg"
import close from "../assets/close.svg"

const Heading = () => {
  return (
    <div className=' w-full  p-5'>
       <div className='flex bg-white justify-between rounded-full w-full p-3 '>
         <div className='flex gap-3'>
            <img src={search} />
            <input type='text ' placeholder='Search Vouchers' className='border-none placeholder:text-xs'/>
        </div>
        <img src={close}/>
       </div>

    </div>
  )
}

export default Heading