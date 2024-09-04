import PropTypes from 'prop-types';
import { CiBookmark } from "react-icons/ci";

const Blog = ({blogs,addBookmarks,readingTime}) => {
    const {cover,author,author_img,posted_date,reading_time,title,hashtags} = blogs;
    return (
        <div className='space-y-5 mb-5'>
            <img className='w-full' src={cover} alt="Cover picture is coming" />
            <div className='md:flex justify-between items-center'>
                <div className='flex space-x-4'>
        </div>
    );
};

export default Blog;