import React from "react";

const GetDemo = () => {
  return (
    <div className="bg-[#F5F7FA] w-full h-[300px] flex items-center justify-center">
      <div className="w-[800px] flex flex-col items-center gap-8">
        <p className="text-[#313131] text-[64px] font-semibold text-center leading-[76px]">
          Pellentesque suscipit fringilla libero eu.
        </p>
        <button className="bg-[#4CAF4F] w-[178px] h-[52px] text-white font-medium rounded-sm cursor-pointer">
          Get a Demo<span className="text-xl">→</span>
        </button>
      </div>
    </div>
  );
};

export default GetDemo;
