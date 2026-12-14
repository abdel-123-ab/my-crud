import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

// getProducts
export const getProducts = createAsyncThunk(
  "products/getProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("https://real-fdd5.onrender.com/products");
      return response.data;
     
    } catch (error) {
      console.log(error.message);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

//addProduct
export const addProduct = createAsyncThunk(
  "products/addProduct",

  async (newProduct, {rejectWithValue}) => {
    // li ja3l id fi alawal morattab bi isti3mal react
   // console.log(getState());
    // const {products} = getState().products;
    // console.log(products);
    // const nextId = products.length > 0 ? Math.max(...products.map(product=>Number(product.id))) + 1  : 1 ;
    // console.log(nextId )
    // const orderedProduct = {
     //   id: nextId,
     //   ...newProduct,
    // }

    // console.log(orderedProduct);
    try {
      const response = await axios.post(
        "https://real-fdd5.onrender.com/products",
       newProduct, //orderedProduct
      );
      
      return response.data; // { message, data }
      
    } catch (error) {
      console.log(error );
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

//deleteProduct

export const deleteProduct = createAsyncThunk("products/deleteProduct",

    async(id,{rejectWithValue})=>{
        try{
             const response =await axios.delete(`https://real-fdd5.onrender.com/products/${id}`)
        return response.data;   // { message }      awwal mara kanat //return id
        }
       catch(error){
        return rejectWithValue(error.response?.data?.message || error.message);
       }
    }
)

//updateProduct

export const updateProduct = createAsyncThunk("products/updateProduct",

    async(updatedProduct,{rejectWithValue})=>{
     try{
       const response = await axios.put(`https://real-fdd5.onrender.com/products/${updatedProduct.id}`,updatedProduct.updateData)
       return response.data;
     }catch(error){
    return rejectWithValue(error.response?.data?.message || error.message);
 
     }
    }
)

const initialState = {
  products: [],
  isLoading: false,
  error: null,
  success:null,  
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearMesages:(state)=>{
      state.error=null;
      state.success=null;
    }
  },
  extraReducers: (builder) => {
    builder
    //getPruducts
      .addCase(getProducts.pending, (state) => {
        state.isLoading = true;
        //  likay la yadhar alkhate al9adim
          state.error = null;
          state.success = null;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
         console.log(action);
        state.isLoading = false;
        state.products = action.payload;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.isLoading = false;
          console.log(action);
        state.error = action.payload;
      })

      //addProduct
      .addCase(addProduct.pending, (state) => {
        state.isLoading = true;
          state.error = null;
          state.success = null;
      })

      .addCase(addProduct.fulfilled, (state, action) => {
        state.isLoading = false;
       
        console.log(action);
       state.success= action.payload.message;
       state.products.push(action.payload.data);

      })
      .addCase(addProduct.rejected,(state,action)=>{
        state.isLoading = false;
       
        state.error=action.payload;
      })
      
      //deleteProduct
      .addCase(deleteProduct.pending,(state)=>{
        state.isLoading = true;
          state.error = null;
          state.success = null;
      })
      .addCase(deleteProduct.fulfilled,(state,action)=>{
        console.log(action);
        state.isLoading=false;
       state.products = state.products.filter(product =>product.id != action.meta.arg);
       state.success = action.payload.message;
      })
      .addCase(deleteProduct.rejected,(state,action)=>{
        state.isLoading=false;
        state.error = action.payload;
      })
      //update
       .addCase(updateProduct.pending,(state)=>{
        state.isLoading = true;
         state.error = null;
          state.success = null;
      })
      .addCase(updateProduct.fulfilled,(state,action)=>{
        console.log(action);
        state.isLoading=false;
        const index = state.products.findIndex(product=>product.id === action.payload.data.id)
        if(index !=-1){
            state.products[index] = action.payload.data;
        }
        state.success = action.payload.message;
      })
      .addCase(updateProduct.rejected,(state,action)=>{
        state.isLoading=false;
        state.error = action.payload;
        
      })

  },
});
export const{clearMesages} = productsSlice.actions;
//console.log(productsSlice.reducer)
export default productsSlice.reducer;
