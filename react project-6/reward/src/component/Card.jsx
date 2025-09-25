import React from 'react';
import line from "../assets/Line 1.svg"

const Card = ({ data }) => {
  return (
    <div className='h-64 w-full text-center bg-white rounded-2xl p-5'>
      <h1 className='text-center'>₹1500</h1>
      <h6 className='text-center'>2 voucher</h6>
      <img src={line} className='p-2'/>
      <div className='grid grid-cols-1 mb-4'>
        {data?.map((ele, i) => (
          <div key={i} className='flex justify-between items-center mt-3'>
            <h6>{ele.heading}</h6>
            <h6>{ele.value}</h6>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
