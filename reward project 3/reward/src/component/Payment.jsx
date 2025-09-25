import React from 'react'
import line from "../assets/Line 70.svg"

const Payment = ({heading}) => {
  return (
    <>
        <h2 className='font-semibold'>{heading}</h2>
    {/* {
    data.map((ele,i)=>(
        <div key={i} className='w-full h-full rounded-[11px] border border-[#FAFAFA] bg-white shadow-[0_1px_4px_0_rgba(142,142,142,0.25)] mt-2 p-1'>

            <div><span>{ele.name}</span>
            <span>{ele.data}</span></div>
        </div>
        
    

    ))
    } */}

    <div className='w-full h-full rounded-[11px] border border-[#FAFAFA] bg-white shadow-[0_1px_4px_0_rgba(142,142,142,0.25)] mt-2 p-3 text-[12px]'>
      <span className='flex justify-between'> <h6>Total Payment </h6> ₹1500</span>
    <span className='flex justify-between text-green-500'><h6>Swiggy Discount(10%)</h6> -₹150</span> 
    <img src={line} className='w-full p-0.5'/>
      <span className='flex justify-between'><h6>Total Payable </h6> ₹1350  </span> 
    </div>
       
  </>
  )
}

export default Payment