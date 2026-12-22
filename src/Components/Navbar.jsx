import React from 'react'
const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <div className="logo">MyWebsite</div>

                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="#login">Login</a></li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar