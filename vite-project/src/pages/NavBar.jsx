// import React from "react"
import {Link} from "react-router-dom"
function NavBar(){
    return(
    <nav>
        <Link to="/">Home page</Link>
        <Link to="/about">About page</Link>
        <Link to="/contact">Contact page</Link>
    </nav>
    );
}
export default NavBar;