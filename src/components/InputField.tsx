import React from "react";

interface props {
  search: string;
  searchString: (value: string) => void;
}

function InputField({ search, searchString }: props) {
  return (
    <div>
      <input
        onChange={(event) => searchString(event.target.value)}
        value={search}
        type="text"
        placeholder="Search products..."
        className="w-full max-w-md p-3 text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
             placeholder-gray-400 transition duration-200 ease-in-out mt-5"
      />
    </div>
  );
}

export default InputField;
