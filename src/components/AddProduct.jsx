import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/products/productsSlice";

/// hna gibt useSelector bach n3alij Add button
import { useSelector } from "react-redux";


function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const dispatch = useDispatch();
 
   const {isLoading} = useSelector(store=>store.products);
  const handleSubmit = async(e) => {
    e.preventDefault();
   //if (!name.trim() || !price) return;
   //dispatch(addProduct({title:name.trim(),price:Number(price)}))
     // ida kan khate ida bhgiti treja3 name wa price khawyin laboda min: await wa unwrap()
   await dispatch(addProduct({title:name.trim(),price:Number(price)})).unwrap();

    //aw  
   /* const result= await dispatch(addProduct({title:name.trim(),price:Number(price)}))
   if (result.meta.requestStatus === "fulfilled") {
    setName("");
    setPrice("");
  } */


  setName("");
   setPrice("");
   
  };

  return (
    <>
      <h2> Add new product</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name=""
          id="name"
          value={name}
          placeholder="Product name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          name=""
          id="price"
          value={price}
          placeholder="Product price"
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit" disabled={isLoading}> {isLoading ? "جاري الإضافة..." : "Add Pruduct"}</button>
      </form>
    </>
  );
}

export default AddProduct;
