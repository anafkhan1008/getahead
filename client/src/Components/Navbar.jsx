import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">GetAhead</Link>
            </div>
            <ul className="navbar-links">
                <li><Link to="/courses">Courses</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
            <div className="navbar-actions">
                <Link to="/login" className="navbar-btn">Login</Link>
                <Link to="/signup" className="navbar-btn navbar-btn-primary">Sign Up</Link>
            </div>
        </nav>
    );
};

export default Navbar;
