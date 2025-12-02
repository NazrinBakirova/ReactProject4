import React from "react";
import Img from "./img/IMG.png";
const Pixelgrade = () => {
  return (
    <div className="w-[80%] flex justify-between items-center m-auto py-10">
      <img src={Img} alt="png" />
      <div className="w-[661px] text-left flex justify-around flex-col items-start h-[300px]">
        <p className="text-[#4D4D4D] text-[36px] font-semibold leading-11 w-[80%]">
          The unseen of spending three years at Pixelgrade
        </p>
        <p className="text-[#717171] text-[14px] font-normal leading-6 w-[85%] pb-6 ">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet
          justo ipsum. Sed accumsan quam vitae est varius fringilla.
          Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
          tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
          Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
          elementum pulvinar odio.
        </p>
        <button className="text-[#ffffff] bg-[#4CAF4F] w-[151px] h-[52px] rounded-sm cursor-pointer ">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Pixelgrade;
