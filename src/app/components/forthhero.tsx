/* eslint-disable @next/next/no-img-element */
import React from 'react'

export default function ForthHero() {
  return (
    <div className="min-h-screen bg-black text-white p-2 flex flex-col justify-center items-center">
      <div className="w-full -mt-80 max-w-[1000px] grid gap-6 md:grid-cols-4 text-center">
        <div className="p-6 bg-white shadow-md rounded-md text-black">
          <img src="/4.jpeg" alt="Burger" className="mb-4 rounded-md" />
          <div className="text-2xl font-bold">Burger</div>
        </div>
        <div className="p-6 bg-white shadow-md rounded-md text-black">
          <img src="/on1.jpeg" alt="Salad" className="mb-4 rounded-md" />
          <div className="text-2xl font-bold">Chicken Salad</div>
        </div>
        <div className="p-6  bg-white shadow-md rounded-md text-black">
          <img src="/on3.jpeg" alt="Roasted Cauliflower Salad" className="mb-4 h-60 w-52 rounded-md" />
          <div className="text-2xl font-bold">Roasted Cauliflower Salad</div>
        </div>
        <div className="p-6 bg-white shadow-md rounded-md text-black">
          <img src="/3.jpeg" alt="Fried Chicken" className="mb-4 h-60 w-52 rounded-md" />
          <div className="text-2xl font-bold">Fried Chicken</div>
        </div>
      </div>
    </div>
  )
}
