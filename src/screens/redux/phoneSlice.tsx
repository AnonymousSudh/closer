import { createSlice } from "@reduxjs/toolkit";

const phoneSlice = createSlice({
    name: "phone",
    initialState: {
        countryCode: "+1",
        phone: ""
    },
    reducers: {
        submitPhoneNumber(state, action) {
            state.countryCode = action.payload.countryCode;
            state.phone = action.payload.phone;
        }
    }
});

export const { submitPhoneNumber } = phoneSlice.actions;
export default phoneSlice.reducer;
