import { useState } from "react";
import AddProduct from "./Form";
import Aproducts from "./Aproducts";
function Handler(){
     const [value, setValue]=useState([]);
     
      const receiveData = (formData) => {
    setValue((prev) => [
      ...prev,
      { ...formData, id: prev.length + 1 }
    ]);
  };
    
    return(
        <>
        <Aproducts data={value} handle={receiveData} />

        <Aproducts data={value}></Aproducts>
       
        </>
    )
}
export default Handler;
