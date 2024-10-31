import { useEffect } from "react";
import { useState } from "react";
import PropTypes from 'prop-types';
import Blog from "./Blog/Blog";

const Blogs = ({addBookmarks,readingTime}) => {
    const [blogs,setBlogs] = useState([]);
    useEffect(()=>{
        fetch('blogs.json')
        .then(response=> response.json())
        .then(data=> setBlogs(data))
    },[])
    return (
    return <div className="md:w-2/3"></div>;
};

export default Blogs;