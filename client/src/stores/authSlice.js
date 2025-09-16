import { createSlice } from "@reduxjs/toolkit";

const initialState  = {
    user: null,
    accessToken: null,
    remember: false
};

const authSlice = createSlice ({
    name: "Auth",
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            const { user , accessToken} = action.payload;

            state.user = user;
            state.accessToken = accessToken;
        },
        updateToken: (state, action) => {
            const { accessToken } = action.payload;
            state.accessToken = accessToken;
        },
        updateUser: (state, action) => {
            const { user } = action.payload;
            state.user = user;
        },
        clearCredentials: (state) => {
            state.user = null;
            state.accessToken = null;
            state.remember = false
        }
    }
});

export const {setCredentials, updateUser, updateToken, clearCredentials} = authSlice.actions;
export default authSlice.reducer;