"use client"
import React from 'react'
import { BookMarked, ArrowDownAZ, ArrowDownZA } from 'lucide-react';
import ProductCard from "@/components/ProductCard";
import { useState } from 'react'; 
import Modal from "./Modal";
import { items } from '../../public/data/items';

export default function ProductList() {  
  const [productItems, setProductItems] = useState(items);
  const [modalItem, setModalItem] = useState(null);
  const [showBookmarks, setShowBookmarks] = useState(false);

  const changeSaved = (id) => {
    setProductItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, saved: !item.saved } : item
      )
    );
  };

  const sortAZ = () => {
    const sorted = [...productItems].sort((a, b) =>
      a.item_name.localeCompare(b.item_name)
    );
    setProductItems(sorted);
  };

  const sortZA = () => {
    const sorted = [...productItems].sort((a, b) =>
      b.item_name.localeCompare(a.item_name)
    );
    setProductItems(sorted);
  };

  const displayedItems = showBookmarks
    ? productItems.filter((item) => item.saved)
    : productItems;

  return (
    <div>
        <div className="flex justify-between">
            <button onClick={() => setShowBookmarks(false)} className="bg-white rounded-xl px-2 text-black text-lg">
              Back
            </button>
            <div className="flex pr-8 gap-6">
              <button onClick={() => setShowBookmarks(true)} className="flex gap-2 hover:text-yellow-400 transition-colors">
                Your Bookmark
                <BookMarked />
              </button>
              <button onClick={sortAZ} className="hover:text-yellow-400 transition-colors">
                <ArrowDownAZ />
              </button>
              <button onClick={sortZA} className="hover:text-yellow-400 transition-colors">
                <ArrowDownZA />
              </button>
            </div>
          </div>
          <div className="p-2 mt-2 text-white flex-col pr-4">
            {displayedItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                changSaved={changeSaved}
                modal={setModalItem}
              />
            ))}
        </div>
        <Modal isOpen={modalItem} item={modalItem} onClose={() => setModalItem(null)}/>
    </div>
  )
}