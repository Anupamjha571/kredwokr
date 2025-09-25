import React from "react";

const Cheading = ({ cheading }) => {
  return (
    <div className="flex items-center justify-between">
      <h4>{cheading} By categories</h4>
      <a href="#" className="text-[#477DFF]">
        View All
      </a>
    </div>
  );
};

export default Cheading;
