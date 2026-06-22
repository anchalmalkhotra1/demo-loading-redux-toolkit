import {createAsyncThunk} from "@reduxjs/toolkit"

const getProducts = createAsyncThunk('products/getProducts', async () => {
    const response = await fetch('https://dummyjson.com/products');
    const res = await response.json();
    return res.products;
});

export default getProducts;