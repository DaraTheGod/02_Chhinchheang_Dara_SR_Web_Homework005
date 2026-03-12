"use client";
import React from "react";

export default function Modal({ isOpen, onClose, item }) {
  if (!isOpen || !item) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="border border-white/10 bg-[#0a0f17] p-6 rounded-xl">
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold">Item Details</h1>
          <button
            className="text-white text-2xl border px-3 py-1 -mt-1 rounded-2xl border-white/10"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div className="flex flex-col gap-4 mt-6 w-120">
          <div className="flex">
            <p className="font-bold text-xl">Product ID:&nbsp;</p> 
            <p className="text-xl">{item.id}</p>
          </div>
          <div className="flex">
            <p className="font-bold text-xl">Name:&nbsp;</p> 
            <p className="text-xl font-extralight">{item.item_name}</p>
          </div>
          <div className="flex">
            <p className="font-bold text-xl">Price:&nbsp;</p> 
            <p className="text-xl">${item.item_price}</p>
          </div>
          <div className="flex">
            <p className="font-bold text-xl">Description:&nbsp;</p> 
            <p className="text-xl">{item.item_description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}