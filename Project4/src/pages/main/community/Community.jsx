import React from 'react'
import Icon from './Img/Icon.png'

const cards = [
  {
    title: "Membership Organisations",
    text: "Our membership management software provides full automation of membership renewals and payments",
  },
  {
    title: "Membership Organisations",
    text: "Our membership management software provides full automation of membership renewals and payments",
  },
  {
    title: "Membership Organisations",
    text: "Our membership management software provides full automation of membership renewals and payments",
  },
]

const Community = () => {
  return (
    <div className='w-full flex flex-col items-center'>
      <p className="text-[36px] font-semibold w-[542px] text-center leading-11 text-[#4D4D4D]">
        Manage your entire community in a single system
      </p>

      <p className="text-[#717171] font-normal text-[16px] py-2.5">
        Who is Nextcent suitable for?
      </p>

      <div className="flex w-[80%] justify-between py-5">

        {cards.map((card, i) => (
          <div
            key={i}
            className="flex justify-around w-[299px] flex-col h-[260px] items-center text-center shadow rounded-lg p-2.5"
          >
            <img src={Icon} alt="icon" className='w-[65px] h-14' />
            <p className="text-[#4D4D4D] text-[28px] leading-9 font-bold">
              {card.title}
            </p>
            <p className="text-[#717171] text-[14px] font-normal leading-5">
              {card.text}
            </p>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Community
