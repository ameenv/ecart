import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'myCart',
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            // state.push(action.payload)
            const existingProduct = state.find(pro => pro.id == action.payload.id)
            if(existingProduct){
                // update quantity and price
                existingProduct.quantity++
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price

                // return {...state.filter(pro => pro.id != existingProduct.id), existingProduct}   
            }
            else {
                state.push({...action.payload, quantity: 1, totalPrice:action.payload.price})
            }
        },
        incrementQuantity: (state, action) => {
            const existingProduct = state.find(pro => pro.id == action.payload.id)
            existingProduct.quantity++
            existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
        },
        decrementQuantity: (state, action) => {
            const existingProduct = state.find(pro => pro.id == action.payload.id)
            existingProduct.quantity--
            existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
        },
        removeFromCart: (state, action) => {
            return state.filter(pro => pro.id != action.payload.id)
        },
        emptyCart: (state, action) => {
            return [];  // immer track this update and change the state
        }
    }
})

export const {addToCart, incrementQuantity, decrementQuantity, removeFromCart, emptyCart} = cartSlice.actions
export default cartSlice.reducer