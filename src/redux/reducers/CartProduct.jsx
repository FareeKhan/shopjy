import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cart: [], // array of products
};

const CartProduct = createSlice({
    name: 'CartProduct',
    initialState,
    reducers: {
        productToCart: (state, action) => {
            const data = action.payload
            const existingProduct = state.cart.find((item) => item.id == data.id && item.size === data.size &&
                item.color === data.color)

            if (existingProduct) {
                existingProduct.quantity += 1
            } else {
                state.cart.push({
                    ...data,
                    // quantity: 1
                })
            }
        },
        incrementQuanity: (state, action) => {
            const id = action.payload
            const existingProduct = state.cart.find((item) => item.id == id)
            console.log('existingProductexistingProduct', existingProduct)

            existingProduct.quantity += 1
        },
        decrementQuanity: (state, action) => {
            const id = action.payload
            const existingProduct = state.cart.find((item) => item.id == id)
            if (existingProduct.quantity > 1) {
                existingProduct.quantity -= 1
            }
        },
        removeCartProduct: (state, action) => {
            const id = action.payload
            const index = state.cart.findIndex((item) => item?.id == id)
            if (index !== -1) {
                state.cart.splice(index, 1)
            }
        },
        emptyCart: (state, action) => {
            state.cart = []
        }
    },
});

export const { productToCart, removeCartProduct, incrementQuanity, decrementQuanity, emptyCart } = CartProduct.actions;
export default CartProduct.reducer;