import React from "react";
import type { product } from "../NonComponentProps/ProductProps";

interface ProductsProps {
  products: product[];
  onclearButton: (value: product[]) => void;
}

function ProductLists({ products, onclearButton }: ProductsProps) {
  return (
    <>
      <table className="table-auto w-full mt-4 border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="text-2xl font-bold border border-gray-300 p-2">
              Id
            </th>
            <th className="text-2xl font-bold border border-gray-300 p-2">
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {products.length ? (
            products.map((prod) => (
              <tr key={prod.id} className="text-center border border-gray-300">
                <td className="p-2">{prod.id}</td>
                <td className="p-2">{prod.category}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="text-center p-4 text-gray-500">
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <button
        onClick={() => onclearButton}
        className="mt-4 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md
             hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400
             transition duration-150 ease-in-out"
      >
        Clear
      </button>
    </>
  );
}

export default ProductLists;
