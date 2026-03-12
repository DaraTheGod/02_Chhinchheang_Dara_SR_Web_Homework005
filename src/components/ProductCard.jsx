"use client"
import React from 'react'
import { Bookmark } from 'lucide-react';

function ProductCard({item, changSaved, modal}) {
  return (
    <div>
        <div className="bg-[#080d14] border border-white/10 rounded-xl p-4 mb-2 flex items-center justify-between">
           <div className="flex gap-4 items-center">
                <img
                    src={item.image}
                    alt={item.item_name}
                    className="w-22 h-16 rounded-lg object-cover"
                />
                <div>
                    <h3 className="font-medium flex gap-3 items-center mb-1">
                        {item.item_name}
                        <p className="text-md text-gray-400">
                            ${item.item_price}
                        </p>
                        <div className="-mt-1 cursor-pointer" onClick={()=>changSaved(item.id)}>
                            <Bookmark fill={item.saved ? "yellow" : "#080d14"} />
                        </div>
                    </h3>
                    <p className="text-sm text-gray-400">
                        {item.item_description}
                    </p>
                </div>
            </div>
            <button onClick={() => modal(item)} className="bg-[#251e48] px-4 py-2 rounded-lg border border-white/10">
                View
            </button>
        </div>
    </div>
  )
}

export default ProductCard