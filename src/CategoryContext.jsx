import { createContext, useState } from "react";
import { useEffect } from "react";
export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
     const [category, setCategory] = useState(()=>{
        const saveCategory= localStorage.getItem('categories')
        return saveCategory ? JSON.parse(saveCategory) : [];
     })
     useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(category));
  }, [category]);
   return (
      < CategoryContext.Provider value={{ category, setCategory }}>
        {children}
      </ CategoryContext.Provider>
    );
    }