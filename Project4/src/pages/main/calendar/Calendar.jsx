import React from 'react'
import IMG from './img/IMG.png'

const Calendar = () => {
  return (
    <div className=' w-full flex justify-center items-center py-[30px]'>
      <div className=" w-[80%] flex justify-around items-center">
        <img src={IMG} alt="img" />
        <div className="w-[600px] flex h-[300px] justify-between flex-col items-start">
            <p className="text-[36px] text-[#4D4D4D] font-semibold leading-11 ">How to design your site footer like we did</p>
            <p className="text-[14px] text-[#717171] font-normal leading-5">Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.</p>
             <button className="w-[151px] h-[52px] bg-[#4CAF4F] text-[#ffffff] rounded-sm cursor-pointer">Learn More</button>
        </div>
      </div>
    </div>
  )
}

export default Calendar
