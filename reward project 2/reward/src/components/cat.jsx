import React, { useState } from "react";
import search from "../assets/search.svg";
import close from "../assets/close.svg";

const Cat = () => {
  const [change, setChange] = useState("");
  const [searchTerm,setSearchTerm]=useState("")

  return (
    <>
      <div className="flex w-full h-[47px] px-4 items-center justify-between border-2 border-transparent shadow rounded-full bg-white">
        <img src={search} className="w-4 h-4" />
        <input
          className="flex-1 mx-2 outline-none text-sm"
          placeholder="Search brands"
          onClick={(e)=>setSearchTerm(e.target.value)}
        />
        <img src={close} className="w-4 h-4 "
        onClick={()=> setSearchTerm(" ")} />
      </div>

      <div className="flex  gap-3 mt-5 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"  >
        {["All brands", "Travel", "Food and Beverages", "Entertainment"].map(
          (item, i) => (
            <span
              key={i}
              onClick={() => setChange(item)}
              className={`rounded-full px-4 py-2 text-sm cursor-pointer ${
                change === item
                  ? "bg-blue-500 text-white"
                  : "bg-white text-black"
              }`}
            >
              {item}
            </span>
          )
        )}
      </div>
    </>
  );
};

export default Cat;
