// ==========================================
// Public Navbar
// Landing, Login र Signup Page मा प्रयोग हुन्छ
// ==========================================

import { Link } from "react-router-dom";
import "./PublicNavbar.css";

// WealthOS Logo
import logo from "../../assets/wealthOSlogo.png";


function PublicNavbar() {

    return (

        <nav className="public-navbar">

            <div className="public-navbar-container">

                {/* Logo */}
                {/* Logo */}

                <Link
                    to="/"
                    className="logo"
                >
                    <img
                        src={logo}
                        alt="WealthOS Logo"
                        className="logo-image"
                    />
                </Link>

                <div className="navbar-buttons">
                    <Link to="/login" className="login-btn">Login</Link>
                    <Link to="/signup" className="signup-btn">Sign Up</Link>
                </div>

            </div>

        </nav>

    );

}

export default PublicNavbar;