import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <Link className="navbar-brand" to="/">Mywebsite</Link>

                    <button class="navbar-toggler"
                        type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarNavDropdown"
                        aria-controls="navbarNavDropdown"
                        aria-expanded="false"
                        aria-label="Toggle navigation">

                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="navbar-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="navbar-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                            <li className="navbar-item">
                                <Link className="nav-link" to="/services">Services</Link>
                            </li>
                            <li className="navbar-item">
                                <Link className="nav-link" to="/contant">contant</Link>
                            </li>

                             <li className="navbar-item">
                                <Link className="nav-link" to="/register">Register</Link>
                            </li>
                      
                       <li className="navbar-item">
                                <Link className="nav-link" to="/login">Login</Link>
                            </li>
                      

                        </ul>

                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar