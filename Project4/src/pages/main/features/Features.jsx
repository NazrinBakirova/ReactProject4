import React from "react";
import Icon from "./img/Icon1.png";

const cards = [
  {
    icon: Icon,
    num: "2,245,341",
    def: "member",
  },
  {
    icon: Icon,
    num: "45,341",
    def: "clubs",
  },
  {
    icon: Icon,
    num: "255,317",
    def: "Event Booking",
  },
  {
    icon: Icon,
    num: "1,915,501",
    def: "Payments",
  },
];

const Features = () => {
  return (
    <div className="bg-[#F5F7FA] w-full h-72 flex items-center justify-center">
      <div className=" w-[80%] flex justify-between items-center">
        <div className=" w-[540px] flex flex-col items-start">
          <p className="text-[36px] text-[#4D4D4D] font-semibold leading-10">
            Helping a local
          </p>
          <p className="text-[36px] text-[#4CAF4F] font-semibold leading-10">
            business reinvent itself
          </p>
          <p className=" text-[#18191F] font-normal pt-2">
            We reached here with our hard work and dedication
          </p>
        </div>
        <div className="flex flex-wrap justify-between w-[540px] h-40 ">
          {cards.map((card, i) => (
            <div className="flex gap-4 items-center w-[255px]" key={i}>
              <img src={card.icon} alt="icon" className="w-12 h-12" />
              <div className="">
                <p className="text-[#4D4D4D] text-[28px] font-bold">
                  {card.num}
                </p>
                <p className=" text-[#717171] font-normal">{card.def}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
