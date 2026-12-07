import { useState } from "react";

function Navbar(){
    const [menuOpen,setMenuOpen]=useState(false)

    const closeMenu=()=>{
        setMenuOpen(false)
    }

    return(
        <nav className="navbar">
            <div className="container nav-container">
                <a href="#home" className="logo" onClick={closeMenu}>
                    G
                </a>

                <button
                className="menu-toggle"
                onClick={()=>setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}>
                     <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </button>

                <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="home" onClick={closeMenu}>Home</a></li>
          <li><a href="#resume" onClick={closeMenu}>Resume</a></li>
          <li><a href="#achievements" onClick={closeMenu}>Achievements</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>
            </div>
        </nav>
    )
}

export default Navbar