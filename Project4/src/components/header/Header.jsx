import React from 'react'
import Logo from "./imgs/logo.png"
const Header = () => {
  return (
    <header className="w-full h-21 bg-[#F5F7FA] flex items-center ">
        <div className="flex justify-between items-center w-[80%] mx-auto">
          <img src={Logo} alt="Logo" className="w-[154px] h-6"/>
          <ul className='flex gap-15'>
            <li className='cursor-pointer transition duration-200 hover:text-[#4CAF4F]'>Home</li>
            <li className='cursor-pointer transition duration-200 hover:text-[#4CAF4F]'>Service</li>
            <li className='cursor-pointer transition duration-200 hover:text-[#4CAF4F]'>Feature</li>
            <li className='cursor-pointer transition duration-200 hover:text-[#4CAF4F]'>Product</li>
            <li className='cursor-pointer transition duration-200 hover:text-[#4CAF4F]'>Testimonial</li>
            <li className='cursor-pointer transition duration-200 hover:text-[#4CAF4F]'>FAQ</li>
          </ul>

          <div className='flex gap-14'>
            <button className='text-[#4CAF4F] cursor-pointer '>Login</button><button className='w-[91px] h-10 bg-[#4CAF4F] text-[#F5F7FA] cursor-pointer rounded-md'>Sign Up</button>
          </div>
        </div>
    </header>
  )
}

export default Header
