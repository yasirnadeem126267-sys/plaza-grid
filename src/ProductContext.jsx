import { createContext, useState } from "react";
import { useEffect } from "react";
export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(()=>{
 const savedProducts = localStorage.getItem("my_products");
    return savedProducts ? JSON.parse(savedProducts) : [];
  });
    
     useEffect(() => {
    localStorage.setItem("my_products", JSON.stringify(products));
  }, [products]);
  return (
    <ProductContext.Provider value={{ products, setProducts }}>
      {children}
    </ProductContext.Provider>
  );

};

