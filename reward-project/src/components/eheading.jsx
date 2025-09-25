import React from "react";

const Eheading = ({ eheading }) => {
  return (
    <div className="flex items-center justify-between">
      <h4>{eheading} Enjoy food and beverages</h4>
      <a href="#" className="text-[#477DFF]">
        View all
      </a>
    </div>
  );
};

export default Eheading;
