import React from "react";

const Term = ({heading, data}) => {
  return (
    <>
      <div className="mt-0.5">
        <h4 className="font-bold text-[#3B3E43]">{heading}</h4>
        <div className="rounded-[11px] border border-[#FAFAFA] bg-white shadow-[0_1px_4px_0_rgba(142,142,142,0.25)] mt-2">
        <ol className=" list-decimal p-5 mt-2 text-gray-600 space-y-1 text-sm pl-7">
          {data?.map((ele,i)=> (
          <li className="p-3">{ele}</li>
          ))}
        </ol>
        </div>
      </div>

     
    </>
  );
};

export default Term;
