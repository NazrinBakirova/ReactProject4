import React from 'react'
import Logo1 from './img/Logo4.png'
import Logo2 from './img/Logo5.png'
import Logo3 from './img/Logo6.png'
import Logo4 from './img/Logo7.png'
import Logo5 from './img/Logo8.png'
import Logo6 from './img/Logo9.png'
import Logo7 from './img/Logo10.png'
const Clients = () => {
  return (
    <div className=' flex flex-col gap-2 justify-center w-full items-center py-[30px]'>
      <p className="text-[#4D4D4D] text-[36px] font-semibold">Our Clients</p>
      <p className=" text-[#717171] font-normal text-4">We have been working with some Fortune 500+ clients</p>
      <div className=" flex w-[80%] justify-between pt-9">
        <img src={Logo1} alt="Icon" />
        <img src={Logo2} alt="Icon" />
        <img src={Logo3} alt="Icon" />
        <img src={Logo4} alt="Icon" />
        <img src={Logo5} alt="Icon" />
        <img src={Logo6} alt="Icon" />
        <img src={Logo7} alt="Icon" />

      </div>
    </div>
  )
}

export default Clients
