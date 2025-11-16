import React, { useEffect } from 'react';
import './App.css';
import Header from './Header';
import Sidebar from './Sidebar';
import Feed from './Feed';
import { useSelector } from 'react-redux';
import { selectUser } from './features/userSlice';
import Login from './Login';
import { auth } from './firebase';


function App() {
  const user = useSelector(selectUser)

  useEffect (() => {
    auth.onAuthStateChanged()
  },[])
  return (
    <div className="app">
      <Header />

      {/* no user render loginpage otherwise render out the rest of the app */}

      {!user ? <Login /> : (
        // {/*App Body */}
      <div className="app__body">
      
        <Sidebar />

        <Feed />

      </div>

      )}

      
      
    </div>
  );
}

export default App;
