import React from "react";
import BannerImg from "./img/banner.png";
const Banner = () => {
  return (
    <div className="bg-[#F5F7FA] w-full h-[600px] flex justify-center">
      <div className=" flex items-center justify-around w-full ">
        <div>
          <div className=" flex flex-col leading-none font-semibold gap-2.5 ">
            <p className="text-[#4D4D4D] text-[64px] ">Lessons and insights</p>
            <p className=" text-[#4CAF4F]  text-[64px]  ">from 8 years</p>
          </div>
          <p className="text-[#717171] text-[16px] py-8 font-normal">
            Where to grow your business as a photographer: site or social media?
          </p>
          <button className="w-32 h-[52px] bg-[#4CAF4F] text-[16px] text-[#ffffff] rounded-sm cursor-pointer">
            Register
          </button>
        </div>
        <img src={BannerImg} alt="Banner" />
      </div>
    </div>
  );
};

export default Banner;
