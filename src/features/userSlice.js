// 📦 Import createSlice from Redux Toolkit to help manage global state more easily
import { createSlice } from '@reduxjs/toolkit';

// 🔰 This is your default state for the user. At first, there's no user logged in.
const initialState = {
  user: null, // "null" means no user info yet
};

// 🧩 createSlice makes a slice of your Redux store just for user-related data
export const userSlice = createSlice({
  name: 'user', // This slice will be called "user" inside the Redux store
  initialState, // We use the default state we defined above

  // ✅ These are the actions (called reducers) that can change the state
  reducers: {
    // 🔓 login reducer: this runs when someone logs in
    // "action.payload" will contain the user's data (like email, name, etc.)
    login: (state, action) => {
      state.user = action.payload; // Save the user data to the state
    },
    // 🔒 logout reducer: this runs when someone logs out
    logout: (state) => {
      state.user = null; // Remove the user data (log them out)
    },
  },
});

// 🚀 Exporting the action functions so you can use them in your components (like Login.js)
export const { login, logout } = userSlice.actions;

// 🔍 This is a helper function (called a selector)
// It lets your components read the current user from the Redux store
export const selectUser = (state) => state.user.user;

// 📦 Finally, export the reducer function so it can be added to the Redux store
export default userSlice.reducer;


// 🧠 In simple terms:
// createSlice() helps you create and manage user state easily.

// You define what the initial state is (no user).

// You define how the state can change (login and logout).

// Then you export those so other parts of your app can use them.

// ✅ This is how React apps remember who's logged in, even across multiple components.

// Would you like to see how this connects to the Redux store (store.js) or how to use selectUser in a component like App.js or Header.js?