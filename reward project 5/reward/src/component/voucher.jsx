import React from "react";
import line from "../assets/Line 3.svg";


const voucher = ({heading}) => {
  return (
    <div className="bg-transparent w-full">
      <h2 className="font-semibold text-[#3B3E43]">{heading}</h2>

      <div className="w-full  h-full">
        <div className="mt-0">
          {[
            { value: "", code: "", pin: "" },
            { value: "", code: "", pin: "" },
          ].map((voucher, i) => (
            <div
              key={i}
              className="mt-4 rounded-[11px] border border-[#FAFAFA] bg-white shadow-[0_1px_4px_0_rgba(142,142,142,0.25)]  "
            >
              <div className=" justify-between items-center  p-2 rounded-md mt-1">
                <input className="text-black " placeholder="Coupon value" />
              </div>
              <img src={line} className="w-full pl-3 pr-5 " />

              <div className="flex justify-between items-center  p-2 rounded-md mt-1">
                <input className="text-black " placeholder="Coupon code" />
                <div className="text-blue-600 text-sm cursor-pointer bg-[#F2F5FF] rounded-[12px] text-[12px] p-[8px]">
                  Copy code
                </div>
              </div>

              <img src={line} className="w-full  pl-3 pr-5 " />
              <div className=" justify-between items-center  p-2 pb-5 rounded-md mt-1">
                <input className="text-black " placeholder="Coupon PIN" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default voucher;
