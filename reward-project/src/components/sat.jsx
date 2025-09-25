import React from 'react'

import Sheading from './sheading'
import uber from "../assets/uber.svg"
import car from "../assets/car.svg"

const sat = () => {
  return (
    <>
 <Sheading heading={"Popular brands"} />
      <div className="flex flex-wrap gap-6 mt-10 p-[16px]">
        {[1, 2, 3, 4, ].map((ele, i) => (
          <div
            className="flex flex-col  gap-2 bg-[#F6F4F4] rounded-2xl p-4 w-[165px] h-[158px] relative "
            key={i}
          >
            <img src={uber} alt="uber" className="w-14 h-14 float-left " />

            <div className="text-left">
              <label className="text-[#3B3E43] text-sm font-medium block">Uber</label>
              <span className="text-[#168819] text-sm font-semibold">6% off</span>
              <img src={car} className=' absolute right-0 bottom-0  w-[87px] h-[56px] '/>
            </div>
            
          </div>
        ))}
      </div>
    </>
  )
}

export default sat