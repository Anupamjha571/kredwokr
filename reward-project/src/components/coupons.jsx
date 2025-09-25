import React from "react";
import Heading from "./heading";

import SwiggyImg from "../assets/swiggy.svg";
import zomato from "../assets/zomato.svg";
import amazon from "../assets/amazon.svg";
import uber from "../assets/uber.svg";
import apollo from "../assets/apollo.svg";
import mmt from "../assets/mmt.svg";

const Coupons = () => {
  return (
    <>
      <Heading heading={"Popular brands"} />
      <div className="grid gap-5 grid-cols-3 sm:grid-co mt-10 justify-between ">
        {[1, 2, 3, 4, 5, 6].map((ele, i) => (
          <div className="flex flex-col gap-2 items-center " key={i}>
            <img src={SwiggyImg} alt="SwiggyImg" className="size-14 " />

            <div className="flex flex-col text-center">
              <label className="text-[#3B3E43] text-[12px] font-medium">
                Swiggy
              </label>
              <span className="text-[#168819] text-[12px] font-semibold">
                5.5% off
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Coupons;
