import { useState } from "react";
import AddProduct from "./Form";
import Aproducts from "./Aproducts";
import Form from "./Form";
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
        </>
    )
}
export default Handler;
