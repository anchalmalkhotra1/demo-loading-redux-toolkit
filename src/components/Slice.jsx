import {createSlice} from "@reduxjs/toolkit"
import getProducts from "./Thunk"

const productSlice = createSlice({
    name:"products",
    initialState:{
        loading:false,
        data:[],
        error:null,
    },
    reducers:{},
    extraReducers:(builder) => {
        builder
        .addCase(getProducts.pending, (state) => {
            state.loading = true;
        })
        .addCase(getProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(getProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
    },
});

export default productSlice.reducer;