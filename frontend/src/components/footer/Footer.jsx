import React from 'react'
import "./footer.css";
import { AiFillFacebook,AiFillInstagram,AiFillTwitterSquare  } from "react-icons/ai";
const Footer = () => {
  return (
    <footer>
        <div className="footer-content">
            <p>
                &copy; 2024 Your virtual Learning Platfrom .All rights reserved.<br/>
                Made with ❤️ <a href="">Nilesh Kumar Bal</a>
            </p>
            <p>
                <div className="social-links">
                    <a href='https://www.facebook.com/profile.php?id=100070156625499'><AiFillFacebook/></a>
                    <a href="https://www.instagram.com/_unknown_x_67/"><AiFillInstagram/></a>
                    <a href="https://x.com/_unknown_x_07"><AiFillTwitterSquare/></a>
                </div>
            </p>
        </div>
    </footer>
  )
}

export default Footer