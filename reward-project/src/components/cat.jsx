import React from "react";
import Cheading from "./cheading";
import air from "../assets/air.svg";
import mmt from "../assets/mmt.svg";
import uber from "../assets/uber.svg";
import swwiggy from "../assets/swiggy.svg";
import zomato from "../assets/zomato.svg";
import zep from "../assets/zep.svg";
import sony from "../assets/sony.svg";
import pvr from "../assets/pvr.svg";
import amazon from "../assets/amazon.svg";
import myntra from "../assets/myntra.svg";
import pantaloon from "../assets/pantaloon.svg";
import nyka from "../assets/nyka.svg";
import group from "../assets/group.svg"

const cat = () => {
  return (
    <>
      <Cheading heading={"By Category"} />
      {/* <div className="grid grid-cols-3  mt-10 gap-[16px] justify-between overflow-x-auto bg-[url{group}] bg-top-right w-full ">
        {[1, 2, 3, 4, 5,6].map((ele, i) => (
          <div
            key={i}
            className="rounded-[12px]  border border-solid border-[#FAFAFA] p-2 w-full max-w-[200px] min-w-[200px]"
            style={{ boxShadow: "0 1px 4px 0 rgba(142, 142, 142, 0.25)" }}
          >
        

            <h4 className="pl-[8px] text-[12px]">Travel </h4>
            <span className="gap-[8px] pl-[8px] text-[12px] text-[#168819]"> UpTo 25% off</span>

            <div class="mt-3 flex -space-x-2 overflow-hidden float-right ">
              <img
                class="inline-block  rounded-full ring-2 ring-white size-[29px]"
                src={air}
                alt=""
              />
              <img
                class="inline-block  rounded-full ring-2 ring-white h-[29px] w-[29px]"
                src={mmt}
                alt=""
              />
              <img
                class="inline-block  rounded-full ring-2 ring-white h-[29px] w-[29px] "
                src={uber}
                alt=""
              />
            </div>
          </div>
        ))}
      </div> */}
      <div className="h-[300px] w-[384px] overflow-x-auto">
      <div className="grid grid-cols-3 gap-4 mt-10 w-[500px] overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
  {[1, 2, 3, 4, 5, 6].map((ele, i) => (
    <div
      key={i}
      className=" border border-solid border-[#FAFAFA] p-2] shadow rounded-2xl"
      
    >
      <h4 className="pl-[8px] text-[12px]">Travel</h4>
      <span className="gap-[8px] pl-[8px] text-[12px] text-[#168819]">UpTo 25% off</span>
      <div className="mt-3 flex -space-x-2 overflow-hidden float-right">
        <img className="inline-block rounded-full ring-2 ring-white size-[29px]" src={air} alt="" />
        <img className="inline-block rounded-full ring-2 ring-white size-[29px]" src={mmt} alt="" />
        <img className="inline-block rounded-full ring-2 ring-white size-[29px]" src={uber} alt="" />
      </div>
    </div>
  ))}
</div>
</div>

      {/* 
      <div className="grid grid-cols-3 gap-55 mt-4 justify-between overflow-x-scroll">
        <div
          className="border-2 rounded-[12px] border-transparent h-30 w-50 "
          style={{ boxShadow: "0 1px 4px 0 rgba(142, 142, 142, 0.25)" }}
        >
          <h4>Travel </h4>
          <span> UpTo 25% off</span>

          <div class="mt-3 flex -space-x-2 overflow-hidden">
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={air}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={mmt}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={uber}
              alt=""
            />
          </div>
        </div>
        <div className="border-2 rounded border-transparent shadow h-30 w-50">
          <h4>Food beeverages </h4>
          <span> UpTo 25% off</span>

          <div class="mt-3 flex -space-x-2 overflow-hidden">
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={zomato}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={swwiggy}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={zep}
              alt=""
            />
          </div>
        </div>
        <div className="border-2 rounded border-transparent shadow h-30 w-50">
          <h4>Entertainment </h4>
          <span> UpTo 25% off</span>

          <div class="mt-3 flex -space-x-2 overflow-hidden">
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={sony}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={pvr}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={sony}
              alt=""
            />
          </div>
        </div>
        <div className="border-2 rounded border-transparent shadow h-30 w-50">
          <h4>Market </h4>
          <span> UpTo 25% off</span>

          <div class="mt-3 flex -space-x-2 overflow-hidden">
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={amazon}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={zep}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={myntra}
              alt=""
            />
          </div>
        </div>
        <div className="border-2 rounded border-transparent shadow h-30 w-50">
          <h4>clothes </h4>
          <span> UpTo 25% off</span>

          <div class="mt-3 flex -space-x-2 overflow-hidden">
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={pantaloon}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={myntra}
              alt=""
            />
            <img
              class="inline-block h-12 w-12 rounded-full ring-2 ring-white"
              src={nyka}
              alt=""
            />
          </div>
        </div>
      </div> */}
    </>
  );
};

export default cat;
