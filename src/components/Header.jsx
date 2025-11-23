import React from "react";
import'./header.css';


const Header = (() => {
    return(
        <div className="header">
            <div className="logo">
                <img src="https://img.freepik.com/premium-vector/digital-movie-logo-template-design
                -vector-emblem-design-concept-creative-symbol-icon_316488-2385.jpg" alt="" />
            </div>
            <div className="menus">
                <a href="">Home</a>
                <a href="">Blog</a>
                <a href="">Contacts</a>
            </div>
            <div className="right">
                <button>Register</button>
                <button>Login</button>

            </div>
        </div>
    )
})
export default Header;