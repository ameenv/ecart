import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: 'mywishlist',
    initialState: [],
    reducers: {
        addToWishlist: (state, action) => {
            state.push(action.payload)  // immer - proxy object - mutation
        },
        removeFromWishList: (state, action) => {
            return state.filter(item => item.id != action.payload) // immutable
        }
    }
})

export const {addToWishlist, removeFromWishList} = wishlistSlice.actions
export default wishlistSlice.reducer