import { createSlice } from '@reduxjs/toolkit';

const LoggedInUserSlice = createSlice({
    name: 'loggedInUser',
    initialState : {
        name: "Chaithra",
    }
})

export default LoggedInUserSlice.reducer;
