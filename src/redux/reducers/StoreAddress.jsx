import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    address: [],
};
const StoreAddress = createSlice({
    name: "StoreAddress",
    initialState,
    reducers: {
        userAddress: (state, action) => {
            const { defaultAddress } = action.payload
            if (defaultAddress) {
                state.address = state.address.map((add) => ({
                    ...add,
                    defaultAddress: false
                }))
                state.address.push(action.payload)
            } else {
                state.address.push(action.payload)
            }
        },
        updateDefault: (state, action) => {
            const address = action.payload
            console.log('addressaddress', action.payload)
            state.address = state.address.map((item) => ({
                ...item,
                defaultAddress: item?.address == address
            }))
        },

        deleteAddress: (state, action) => {
            const id = action.payload
            const index = state.address.findIndex((item) => item?.id == id)
            if (index !== -1) {
                state.address?.splice(index, 1)
            }
        },
        emptyAddress: (state, action) => {
            state.address = []
        }
    }
})

export const { userAddress, deleteAddress, emptyAddress, updateDefault } = StoreAddress.actions
export default StoreAddress.reducer