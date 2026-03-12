import React from 'react'

export default function Header() {
  return (
    <div className="w-full h-20 bg-[#12171e] flex justify-between items-center px-4">
      <div className="flex items-center gap-4">
        <div>
          <img className="w-15 h-15 rounded-4xl border-3" src="/cat.webp" alt="" />
        </div>
        <div className="font-semibold text-2xl">
          <h1>Dashboard</h1>
        </div>
      </div>
      <div>
        <input className="border border-white/10 bg-[#1b2027] rounded-xl h-12 w-70 p-3 text-lg" placeholder="Search by item name..." type="search" />
      </div>
    </div>
  );
}