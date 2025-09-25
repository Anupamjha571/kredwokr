import React from "react";
import reactangle from "../assets/Rectangle 41981.svg";
import swiggy from "../assets/Rectangle 41978.svg";
import line from "../assets/line.svg"
import active from "../assets/Frame 1618873494.svg"
import right from "../assets/right.svg"
import white from "../assets/whitecircle.svg"


const Card = () => {
  return (
    <div className="h-full w-full ">
      <div className="flex ">
         <div className="absolute pt-[40px] ">
                    <img src={white} />
                    <br></br>
                     <img src={white} />
                     <br></br>
                      <img src={white} />
                      <br></br>
                       <img src={white} />
                    
                </div>
        <img src={reactangle} className="rounded-tl-2xl rounded-bl-2xl h-53 " />
        {/**  first part in box*/}
        <div className="w-full h-full shadow  rounded-tr-2xl rounded-br-2xl    ">
        <div className="flex justify-between p-3 ">
         
         
          <div className="flex gap-2 ">
            <img src={swiggy} className="size-14" />
            <h6 className="align-middle mt-3.5"> Swiggy voucher</h6>
          </div>
        
          <div>
            <h6> ₹2000</h6>
            <h6>1 Voucher</h6>
         </div>
          </div>
          

          <img src={line} className="mt-4 w-full"/>
         {/**second  */}
          <div className="flex justify-between p-3">
           <span>
            <h4 className="text-[#3B3E43]">Validity</h4>
            <h6>Use by 24 Jul 2025</h6>
           </span>
            <span>
            Status
            <img src={active} />
            </span>
          </div>

          {/**last */}
          <div className="bg-[#F2F5FF] rounded-br-2xl w-full pt-2 pb-2 pl-[92px] pr-[92px]  ">
            <span className="flex justify-center gap-4">
                <h6 className="text-[#477DFF]">View Detail </h6>
                <img src={right}/>
            </span>

          </div>

            
        </div>
        

      </div>
    </div>
  );
};

export default Card;
