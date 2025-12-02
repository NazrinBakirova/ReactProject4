import React from "react";
import Pic from "./imgs/image 18.png";

const cards = [
  {
    img: Pic,
    title: "Creating Streamlined Safeguarding Processes with OneRen",
  },
  {
    img: Pic,
    title:
      "What are your safeguarding responsibilities and how can you manage them?",
  },
  {
    img: Pic,
    title: "Revamping the Membership Model with Triathlon Australia",
  },
];
const Updates = () => {
  return (
    <div className="flex flex-col gap-4 justify-center w-full items-center pb-15">
      <div className="flex flex-col gap-2 justify-center items-center w-[628px] text-center">
        <p className="text-[#4D4D4D] text-[36px] font-semibold">
          Caring is the new marketing
        </p>
        <p className="text-[#717171] text-[16px] leading-6 w-[580px]">
          The Nexcent blog is the best place to read about the latest membership
          insights, trends and more. See who's joining the community, read about
          how our community are increasing their membership income and lot's
          more.​
        </p>
      </div>
      <div className="flex w-[80%] items-center justify-between py-7">
        {cards.map((card, i) => (
          <div
            key={i}
            className="group cursor-pointer flex flex-col items-center "
          >
            <img
              src={card.img}
              alt="img"
              className="w-[368px] h-[200px] object-cover rounded-xl"
            />
            <div
              className="bg-[#f8f8fa] w-[300px] h-44 -mt-8 p-5 rounded-xl 
                            text-center shadow transition flex flex-col items-center
                            group-hover:shadow-lg group-hover:-translate-y-1"
            >
              <p className="text-[#717171] text-[18px] font-semibold mb-4">{card.title}</p>

              <button
                className="text-[#4CAF4F] font-semibold  flex items-center gap-1
                                 transition group-hover:underline group-hover:translate-x-1"
              >
                Read more <span className="text-xl">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Updates;
