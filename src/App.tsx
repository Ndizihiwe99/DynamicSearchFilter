import React, { useEffect, useState } from "react";
import DropDown from "./components/DropDown";
import InputField from "./components/InputField";
import ProductLists from "./components/ProductLists";
import type { product } from "./NonComponentProps/ProductProps";

function App() {
  const [products, setProducts] = useState([
    { id: 1, category: "Electonic" },
    { id: 2, category: "Clothing" },
    { id: 3, category: "Books" },
  ]);
  const [searchText, setSearchText] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCtegory, setSelectedCategory] = useState("All");

  useEffect(() => {
    let result = filteredProducts;
    if (searchText.trim()) {
      result = result.filter((p) =>
        p.category.toLowerCase().includes(searchText.toLowerCase())
      );

      if (selectedCtegory != "All") {
        result = result.filter(
          (p) => p.category.toLowerCase() === selectedCtegory.toLowerCase()
        );
      }
    }

    setFilteredProducts(result);
  }, [searchText, filteredProducts, selectedCtegory]);

  const handleClearButton = (prev: product[]) => {
    setSearchText("");
    setProducts(prev);
    setSelectedCategory("All");
  };

  return (
    <div>
      <InputField search={searchText} searchString={setSearchText} />
      <DropDown />
      <ProductLists products={products} onclearButton={handleClearButton} />
    </div>
  );
}

export default App;
