import { react, useContext } from "react";
import { useEffect, useState } from "react";
import { useReducer } from "react";
import { createContext } from "react";
import { create } from "zustand";

const products = [
  {
    id: 0,
    title: "Milk",
    price: 19.99,
    discountedPrice: 19.99,
  },
  {
    id: 1,
    title: "Bread",
    price: 12.99,
    discountedPrice: 12.99,
  },
  {
    id: 2,
    title: "Cheese",
    price: 25.99,
    discountedPrice: 25.99,
  },
];

const useProductsStore = create((add) => ({
  count: 0,
  addProduct: () => add((state) => ({ add: state.count + 1 })),
  clearProducts: () => set({ count: 0 }),
}));

function App() {
  const products = useProductsStore((state) => state.products);
  const addProduct = useProductsStore((state) => state.addProduct);
  const clearProducts = useProductsStore((state) => state.clearProducts);

  return (
    <div>
      <div>Products: {products}</div>
      <button onClick={addProduct}>Click here to add a product</button>
      <button onClick={clearProducts}>Clear products</button>
    </div>
  );
}
export default App;
