import React from "react";
import point from "../assets/point.svg";

const Bheading = ({ bheading }) => {
  return (
    <>
      <div className="flex items-center justify-between">
        <h4>{bheading} Brand vouchers</h4>
        <img
          src={point}
          alt="point"
          className="w-6 h-4 pl-5 rounded-full bg-white shrink-0"
        />
      </div>

      <div className="flex justify-between text-sm text-black  mt-3 border-2 border-transparent shadow-2xs rounded-full bg-white w-99 h-[65px] align-center pl-3 p-2">
        <div className="text-center">
          ₹110 <br />
          <span className="text-xs text-center text-gray-500">
            Total money saved
          </span>
        </div>
        <div>
          10 <br />
          <span className="text-xs text-center text-gray-500">
            Vouchers bought
          </span>
        </div>
      </div>
    </>
  );
};

export default Bheading;
