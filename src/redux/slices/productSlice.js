import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// async task return Pormise.
// for async action - pending, fullfilled, rejected are handled in 'extraReducers'
export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const result = await axios('https://dummyjson.com/products')
    localStorage.setItem('allProducts', JSON.stringify(result.data.products))
    return result.data.products
})

// createSlice return an object with key {action, reducer}
const productSlice = createSlice({
    name: "products",
    initialState: {
        allProducts: [],
        dummyAllProducts: [],
        loading: false,
        error: ""
    }, 
    reducers: {
        searchProduct: (state, action) => {
            state.allProducts = state.dummyAllProducts.filter(pro => pro.title.toLowerCase().includes(action.payload.toLowerCase()))
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.allProducts = action.payload
            state.dummyAllProducts = action.payload
            state.loading = false
            state.error = ""
        })
        builder.addCase(fetchProducts.pending, (state, action) => {
            state.allProducts = []
            state.loading = true
            state.error = ""
        })
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.allProducts = []
            state.loading = false
            state.error = `API CALL FAILED. Please try after some time ${action.error}`
        })
    }
})

export const {searchProduct} = productSlice.actions
export default productSlice.reducer