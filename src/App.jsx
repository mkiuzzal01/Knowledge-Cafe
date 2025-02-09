import Header from './component/Header/Header'
import Blogs from './component/Blogs/Blogs'
import Bookmarks from './component/Bookmarks/Bookmarks'
import './App.css'
import { useState } from 'react'

function App() {
  const [bookmarks,setBookmarks] = useState([]);
  const [reading,setReadingTime] = useState(0);

  const addBookmarks = blogs =>{
    const newBookmarks = [...bookmarks, blogs];
    setBookmarks(newBookmarks);
  }
  return (
    <>
     <Header></Header>
    </>
  )
}

export default App