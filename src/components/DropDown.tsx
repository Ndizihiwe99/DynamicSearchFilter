import React from "react";

function DropDown() {
  return (
    <select
      className="w-full max-w-xs p-3 border border-gray-300 rounded-lg shadow-sm 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
             bg-white text-gray-700 transition duration-200 ease-in-out mt-5"
      defaultValue="All"
    >
      <option value="All">All</option>
      <option value="Electronics">Electronics</option>
      <option value="Clothing">Clothing</option>
      <option value="Books">Books</option>
    </select>
  );
}

export default DropDown;
