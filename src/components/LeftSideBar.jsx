import React from "react";
import Button from "./Button";

export default function LeftSideBar() {
  const menus = [
    "Overview",
    "Items",
    "Orders",
    "Customers",
    "Setting",
  ]
  return (
    <div>
      <h2 className="text-lg mb-2">Menu</h2>
      <div className="flex flex-col gap-2">
        {menus.map((menu, index) => (
          <Button key={index} name={menu} />
        ))}
      </div>
    </div>
  );
}