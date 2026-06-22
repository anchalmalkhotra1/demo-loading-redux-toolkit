import { configureStore} from '@reduxjs/toolkit'
import productReducer from './Slice'

const Store = configureStore({
    reducer:{
        products:productReducer,
    },
});

export default Store;