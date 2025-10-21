import React from 'react';
import "./header.css";
import {Link} from "react-router-dom";

const Header = ({isAuth}) => {
  return (
    <header>
        <div className="logo">Virtual Learning</div>
        <div className='marq'><marquee behavior="scroll" direction="right">Where Knowledge Meets Innovation</marquee></div>
        <div className="link">
            <Link to={'/'}>Home</Link>
            <Link to={'/courses'}>Courses</Link>
            <Link to={'/about'}>About</Link>
            {
              isAuth?(
                <Link to={'/account'}>Account</Link>
              ):(
                <Link to={'/login'}>Login</Link>
              )
            }
        </div>
    </header>
  )
}

export default Header