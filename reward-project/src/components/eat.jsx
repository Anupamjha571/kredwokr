import React from "react";

import Eheading from "./eheading";

import kfc from "../assets/kfc.svg";
import chic from "../assets/chic.svg";

const eat = () => {
  return (
    <>
      <Eheading heading={"Popular brands"} />
      <div className="flex flex-wrap gap-6 mt-10 p-[16px]">
        {[1, 2, 3, 4].map((ele, i) => (
          <div
            className="flex flex-col  gap-2 bg-[#F6F4F4] rounded-2xl p-4 w-[165px] h-[158px] relative"
            key={i}
          >
            <img src={kfc} alt="kfc" className="w-14 h-14 float-left" />

            <div className="text-left">
              <label className="text-[#3B3E43] text-sm font-medium block">
                KFC
              </label>
              <span className="text-[#168819] text-sm font-semibold">
                6% off
              </span>
              <img src={chic} className="absolute right-0 bottom-0 w-[87px] h-[42px]  " />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default eat;
