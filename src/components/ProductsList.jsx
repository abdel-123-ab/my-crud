import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts,deleteProduct, updateProduct,clearMesages} from "../features/products/productsSlice";
import { Link } from "react-router";

function ProductsList() {
  const dispatch = useDispatch();
  const { products, isLoading, error,success} = useSelector((store) => store.products);

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  useEffect(() => {
    if(success){

     const timer = setTimeout(()=>{
      dispatch(clearMesages());
    },3000);
    return ()=> clearTimeout(timer)
    }
   
  
  }, [error,success]);


  return (
    <>
      {isLoading && <p>........</p>}
      {error && <p>{error}</p>}
      {success && <p>{success}</p>}
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <h4>{product.price}</h4>
          <button onClick={()=>dispatch(deleteProduct(product.id))} disabled={isLoading}>Delete Product</button>
       {/*<button onClick={()=>dispatch(updateProduct({...product,title:"batal"}))}> Update Product</button>*/}
       <Link to={`/products/${product.id}`}>UPDATE</Link>
         </div>
      ))}

      <Link to="/"> Go HOME</Link>
    </>
  );
}

export default ProductsList;

