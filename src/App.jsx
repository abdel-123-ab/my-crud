import { BrowserRouter, Routes, Route } from "react-router";
import ProductsList from "./components/ProductsList";
import AddProduct from "./components/AddProduct";
import UpdateProduct from "./components/UpdateProduct";
import SharedLayout from "./components/SharedLayout";
import { updateProduct } from "./features/products/productsSlice";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SharedLayout/>}>
        
        <Route index  element={<div>home</div>}/>
        <Route path="products" element={<ProductsList/>}/>
        <Route path="products" element={<AddProduct/>}/>
        <Route path="products/:productId" element={<UpdateProduct/>}/>
        <Route path="*" element={<div>ERROR</div>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
