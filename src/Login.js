// Importing necessary modules from React and other files
import React, { useState } from 'react'; 
// 🔹 React is used to build the UI, and useState is a React Hook to manage component state (e.g., form values)

import './Login.css'; 
// 🔹 This imports your CSS file for styling the login component

import { auth } from './firebase'; 
// 🔹 This brings in the Firebase authentication object from your custom firebase.js file

import { useDispatch } from 'react-redux'; 
// 🔹 useDispatch is a React-Redux hook that allows you to send actions (like login) to the Redux store

import { login } from './features/userSlice'; 
// 🔹 This is your custom login action defined in Redux — it updates the user in the global state

// ✅ Importing Firebase Authentication functions (for modular Firebase SDK v9+)
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';

function Login() {
  // 👇 State hooks for each form input field (name, profile picture URL, email, password)
  const [email, setEmail] = useState('');         // Stores user's email
  const [password, setPassword] = useState('');   // Stores user's password
  const [name, setName] = useState('');           // Stores user's full name
  const [profilePic, setProfilePic] = useState(''); // Stores optional profile pic URL

  const dispatch = useDispatch(); // Initializes dispatch so we can send Redux actions

  // 🔐 Function to handle "Sign In" button click
  const loginToApp = (e) => {
    e.preventDefault(); // Prevents the default form submission behavior (page reload)

    // Firebase function to log in an existing user with email and password
    signInWithEmailAndPassword(auth, email, password)
      .then((userAuth) => {
        // If login is successful, dispatch the user info to Redux global state
        dispatch(login({
          email: userAuth.user.email,          // Save the user's email
          uid: userAuth.user.uid,              // Save the user's unique ID
          displayName: userAuth.user.displayName,  // Save display name (already stored in Firebase)
          photoUrl: userAuth.user.photoURL,        // Save profile picture URL
        }));
      })
      .catch(error => alert(error.message)); // If login fails, show an alert
  };

  // 🧾 Function to handle "Register Now" link click
  const register = () => {
    if (!name) {
      // If full name is missing, show a warning
      return alert('Please enter a full name');
    }

    // Firebase function to create a new user account with email and password
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user; // Get the created user object

        // Update the new user's profile with name and profile picture
        return updateProfile(user, {
          displayName: name,
          photoURL: profilePic,
        }).then(() => {
          // After profile update, dispatch the new user's data to Redux
          dispatch(login({
            email: user.email,
            uid: user.uid,
            displayName: name,
            photoUrl: profilePic,
          }));
        });
      })
      .catch(error => alert(error)); // If registration fails, show an error
  };

  // 📄 JSX UI that gets rendered on the screen
  return (
    <div className='login'> {/* Outer container for the login form */}
      {/* LinkedIn logo image */}
      <img 
        src="https://e7.pngegg.com/pngimages/426/900/png-clipart-linkedin-linkedin.png" 
        alt="LinkedIn logo" 
      />

      {/* Form for sign in and registration */}
      <form>
        {/* Input field for full name (required when registering) */}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)} // Updates name state when typing
          placeholder='Full name (required if registering)'
          type="text"
        />

        {/* Input field for profile picture URL (optional) */}
        <input
          value={profilePic}
          onChange={(e) => setProfilePic(e.target.value)} // Updates profilePic state
          placeholder='Profile pic URL (optional)'
          type='text'
        />

        {/* Input field for email */}
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)} // Updates email state
          placeholder='Email'
          type="email"
        />

        {/* Input field for password */}
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)} // Updates password state
          placeholder='Password'
          type="password"
        />

        {/* Submit button that logs in user when clicked */}
        <button type='submit' onClick={loginToApp}>Sign In</button>
      </form>

      {/* Text below form with a clickable "Register Now" link */}
      <p>Not a member?
        {/* When clicked, triggers register function */}
        <span className='login__register' onClick={register}> Register Now</span>
      </p>
    </div>
  );
}

// Exports the component so it can be used in other parts of the app
export default Login;
