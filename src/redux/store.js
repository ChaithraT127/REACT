import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import loggedInUserReducer from './loggedInUserSlice';

const store = configureStore({
  reducer: {
    users: userReducer,
    loggedInUser: loggedInUserReducer,
  },
});

export default store;