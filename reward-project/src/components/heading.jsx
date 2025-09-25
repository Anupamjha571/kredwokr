import React from "react";

const Heading = ({ heading }) => {
  return (
    <div className="flex items-center justify-between">
      <h4>{heading}</h4>
      <a href="#" className="text-[#477DFF]">View More</a>
    </div>
  );
};

export default Heading;
