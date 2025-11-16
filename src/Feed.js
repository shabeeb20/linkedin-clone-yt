// 1. Import everything we need
import React, { useEffect, useState } from 'react';
import './Feed.css';

import CreateIcon from '@mui/icons-material/Create';
import InputOption from './InputOption';
import ImageIcon from '@mui/icons-material/Image';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import EventNoteIcon from '@mui/icons-material/EventNote';
import CalenderViewDayIcon from '@mui/icons-material/CalendarViewDay';

import Post from './Post';
import { db } from './firebase';

// These are Firestore functions (Firebase v9)
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

function Feed() {
  // input → user typed message
  const [input, setInput] = useState('');
  // posts → list of all posts from Firestore
  const [posts, setPosts] = useState([]);

  // Runs only once when page loads
  useEffect(() => {
    // Get a reference to the 'posts' collection in Firestore
    const postsRef = collection(db, 'posts');

    // Make a query: order posts by latest first (timestamp)
    const q = query(postsRef, orderBy('timestamp', 'desc'));

    // Listen to real-time updates
    const unsubscribe = onSnapshot(q, (snapshot) => {
      // When data changes, update posts
      setPosts(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          data: doc.data(),
        }))
      );
    });

    // Clean up the listener when we leave the page
    return () => unsubscribe();
  }, []);

  // When the user clicks "Send"
  const sendPost = async (e) => {
    e.preventDefault(); // stop page from refreshing

    // Don’t allow empty messages
    if (input.trim() === '') return;

    // Add a new post to Firestore
    await addDoc(collection(db, 'posts'), {
      name: 'Ashkar',               // your name
      description: 'This is a test', // your email or description
      message: input,                // what user typed
      photoUrl:'',
      timestamp: serverTimestamp(),  // server time
    });

    // Clear the input box
    setInput('');
  };

  return (
    <div className="feed">
      {/* Top input box */}
      <div className="feed__inputContainer">
        <div className="feed__input">
          <CreateIcon />
          <form onSubmit={sendPost}>
            <input
              type="text"
              placeholder="Start a post"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>

        {/* Icons below input */}
        <div className="feed__inputOptions">
          <InputOption Icon={ImageIcon} title="Photo" color="#70B5F9" />
          <InputOption Icon={SubscriptionsIcon} title="Video" color="#E7A33E" />
          <InputOption Icon={EventNoteIcon} title="Event" color="#C0CBCD" />
          <InputOption Icon={CalenderViewDayIcon} title="Write article" color="#7FC15E" />
        </div>
      </div>

      {/* List of posts (from Firestore) */}
      {posts.map(({ id, data: {name,description,message,photoUrl} }) => (
        <Post
          key={id}
          name={name}
          description={description}
          message={message}
          photoUrl={photoUrl}
        />
      ))}
    </div>
  );
}

export default Feed;



// 1. useState: Creating a State for Posts
// js
// Copy
// Edit
// const [posts, setPosts] = useState([]);
// This line means:

// posts is a variable that holds all the posts.

// setPosts is a function to update the posts.

// useState([]) initializes it with an empty array, meaning at the beginning there are no posts.

// 🧠 Think of it like a box to store all your posts. It's empty at first.


// 2. sendPost Function: Adding a New Post
// js
// Copy
// Edit
// const sendPost = (e) => {
//   e.preventDefault();
// };
// This is a function that will run when you click the "Send" button.

// e.preventDefault() stops the page from refreshing when the button is clicked (default browser behavior of a form submit).

// Later, you can use setPosts inside this function to add new posts.


// 3. Button: Triggers sendPost
// js
// Copy
// Edit
// <button onClick={sendPost} type="submit">Send</button>
// This button says:

// When it's clicked, run the sendPost function.

// type="submit" makes it act like a form submit button.


// 4. Displaying Posts from the Array
// js
// Copy
// Edit
// {posts.map((post) => (
//   <Post />
// ))}
// posts.map(...) means: for each post in the posts array, show a <Post /> component.

// But right now, it's not passing any data (name, message, etc.) to the Post component — it's just empty.

// 🧠 If posts has 3 items, this will render <Post /> 3 times.


// 5. Hardcoded Example Post
// js
// Copy
// Edit
// <Post name='Shabeeb MM' description='This is a test' message='Wow this is worked'/>
// This is a single, hard-coded post that is always shown.

// It gives:

// name = "Shabeeb MM"

// description = "This is a test"

// message = "Wow this is worked"

// This is just for example/testing purposes.


// | Code Part           | What It Does                       |
// | ------------------- | ---------------------------------- |
// | `useState([])`      | Creates empty list for posts       |
// | `sendPost()`        | Runs when you click "Send"         |
// | `<button>`          | Triggers `sendPost()`              |
// | `posts.map(...)`    | Loops through posts and shows them |
// | `<Post name=... />` | Shows one post with details        |
