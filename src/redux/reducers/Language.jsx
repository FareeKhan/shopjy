import { createSlice } from "@reduxjs/toolkit";

const Language = createSlice({
    name: "language",
    initialState: {
        language: "en"
    },
    reducers: {
        languageSelection: (state, action) => {
            state.language = action.payload
            console.log('---->>',action.payload)

        }
    }
})

export const { languageSelection } = Language.actions
export default Language.reducer