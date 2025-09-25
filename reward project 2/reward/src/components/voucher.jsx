import React from "react";
import amazon from "../assets/amazon.svg";
import Heading from "./heading";
import line from "../assets/Line 1.svg";
import set from "../assets/set.svg";

const Voucher = () => {
  return (
    <>
    <div className="flex items-center justify-between">
       <Heading heading={"125 vouchers"} />
       <div className="flex items-center gap-2 text-[#477DFF] text-[12px] h-[33px] px-3 border-2 border-transparent rounded-full bg-[#F0F4FF] ">
        <img src={set} alt="sort icon" className="w-4 h-4" />
        <span>Sort</span>
      </div>

    </div>
     
      <div className="mt-10 w-[500px] h-[600px] flex flex-col gap-4">
        {[1, 2, 3, 4, 5, 6].map((ele, i) => (
          <div key={i}>
            <div className="flex items-center p-2 gap-4">
              <div className="size-14 bg-black rounded-2xl flex items-center justify-center">
                <img src={amazon} alt="Amazon" className="size-10" />
              </div>
              <div>
                <p className="text-[#3B3E43] text-sm font-medium">Amazon</p>
                <p className="text-[#168819] text-base font-semibold">5.5% off</p>
              </div>
            </div>
             <img src={line}  className="w-full" />
          </div>
        ))}
      </div>
    </>
  );
};

export default Voucher;
