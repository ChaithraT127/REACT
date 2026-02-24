import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'users',
  initialState: {
    specialUsers: [],
  },
  reducers: {
    addUserToSpecialList: (state, action) => {
      const userExists = state.specialUsers.some(
        (user) => user.id === action.payload.id
      );

      if (!userExists) {
        state.specialUsers.push(action.payload);
      }
    },
    removeUserFromSpecialList: (state, action) => {
      state.specialUsers = state.specialUsers.filter(
        (user) => user.id !== action.payload.id
      );
    },
  },
});

export const { addUserToSpecialList, removeUserFromSpecialList } = userSlice.actions;
export default userSlice.reducer;