import { useState,useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link,useParams } from "react-router";
import { updateProduct } from "../features/products/productsSlice";
import { getProducts,clearMesages } from "../features/products/productsSlice";
import { useSelector } from "react-redux";
function UpdateProduct() {
  const {productId} = useParams();
   const dispatch = useDispatch(); 
       //console.log(productId );
        
       const { products,success,error} = useSelector((store) => store.products);
      // console.log("is : ", products)
       const findProduct = products.find(product=>product.id === Number(productId));// lazim ta7wil productId ila number
      // console.log("findProduct is",findProduct)

      const [controlId,setControlId] = useState(null)
       if (!/^\d+$/.test(productId)){
        setControlId("ID not Numeric!")
        return 
       }

      const [title, setTitle] = useState("");
      const [price, setPrice] = useState("");

 // إذا كانت القائمة فارغة (مثلاً عند تحديث الصفحة)، نجلب المنتجات من السيرفر
 useEffect(() => {
 if (products.length===0 ){
    dispatch(getProducts());
  }
    
  }, [products.length ])

// تعبئة حقول الإدخال بمجرد توفر بيانات المنتج
 useEffect(()=>{
  if (findProduct){
    setTitle(findProduct.title)
    setPrice(findProduct.price)
  }
}
  ,[findProduct])   
                   
 useEffect(() => {
    if(success){

     const timer = setTimeout(()=>{
      dispatch(clearMesages());
    },3000);
    return ()=> clearTimeout(timer)
    }
   
  
  }, [error,success]);

  
  const handleSubmit= async(e)=>{
    e.preventDefault();
   // if(!name.trim() || !price) return

    await dispatch(updateProduct({ id: productId ,updateData:{title:title.trim(),price}})).unwrap();
   //  setName("");
    //setPrice("");

  }

  return (
    <>
      {controlID ? <p>{controlID}</p> 
      
      : 
      <div>
      <h2>Update product</h2>
       <p>{`ID is = ${productId}` }</p>
       <p>{success}</p>
       <p>{error}</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name=""
          id="name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
         <input
          type="number"
          name=""
          id="name"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">Update Product</button>
      </form> 
      </div>
      }
    </>
  );
}

export default UpdateProduct;
