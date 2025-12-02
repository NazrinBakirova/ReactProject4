import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <div className="w-full h-[328px] bg-[#263238] flex items-center justify-center">
      <div className="flex flex-row w-[80%] justify-between">
        <div className="flex flex-col items-start h-[200px] justify-around">
          <div className="text-[#f5f7fac1] font-[14px]">
            <p className="">Copyright © 2020 Nexcent ltd.</p>
            <p className="">All rights reserved</p>
          </div>
          <div className="text-[#F5F7FA] flex gap-3 text-[22px]">
            <button>
              <FontAwesomeIcon
                icon={faFacebook}
                className="px-1.5 py-2 bg-[#364147] rounded-[50%] cursor-pointer"
              />
            </button>
            <button>
              <FontAwesomeIcon
                icon={faFacebook}
                className="px-1.5 py-2 bg-[#364147] rounded-[50%] cursor-pointer"
              />
            </button>
            <button>
              <FontAwesomeIcon
                icon={faFacebook}
                className="px-1.5 py-2 bg-[#364147] rounded-[50%] cursor-pointer"
              />
            </button>
            <button>
              <FontAwesomeIcon
                icon={faFacebook}
                className="px-1.5 py-2 bg-[#364147] rounded-[50%] cursor-pointer"
              />
            </button>
          </div>
        </div>
        <div className="flex gap-7.5">
          <div className="text-[#f5f7fac1] font-[14px] flex flex-col gap-3 items-start w-40">
            <p className="text-[#FFFFFF] font-semibold text-[20px] pb-2.5">
              Company
            </p>
            <p>About us </p>
            <p>About us </p>
            <p>About us </p>
            <p>About us </p>
            <p>About us </p>
          </div>
          <div className="text-[#f5f7fac1] font-[14px] flex flex-col gap-3 items-start w-40">
            <p className="text-[#FFFFFF] font-semibold text-[20px] pb-2.5">
              Company
            </p>
            <p>About us </p>
            <p>About us </p>
            <p>About us </p>
            <p>About us </p>
            <p>About us </p>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-[#FFFFFF] font-semibold text-[20px] pb-2.5">
              Stay up to date
            </p>
            <input
              type="text"
              placeholder="Your Email Address "
              className="bg-[#ffffff34] w-[255px] h-10 rounded-lg px-2 text-[#ffffff]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
