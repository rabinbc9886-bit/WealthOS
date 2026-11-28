// ==========================================
// App Navbar
// ==========================================

import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import logo from "../../assets/wealthOSlogo.png";

import "./AppNavbar.css";

function AppNavbar() {

    const { currentUser } = useAuth();

    const userInitial =
        currentUser?.email?.charAt(0).toUpperCase() || "U";

    return (

        <nav className="navbar">

            <div className="nav-container">

                {/* Logo */}

                <div className="logo">

                    <NavLink to="/home">

                        <img
                            src={logo}
                            alt="WealthOS"
                            className="logo-image"
                        />

                    </NavLink>

                </div>

                {/* Navigation */}

                <ul className="nav-links">

                    <li>
                        <NavLink to="/home">Home</NavLink>
                    </li>

                    <li>
                        <NavLink to="/notice">Notice</NavLink>
                    </li>

                    <li>
                        <NavLink to="/tools">Tools</NavLink>
                    </li>

                    <li>
                        <NavLink to="/documents">Documents</NavLink>
                    </li>

                    <li>
                        <NavLink to="/finance">Personal Finance</NavLink>
                    </li>
                    <li>
                        <NavLink to="/friends">Friends</NavLink>
                    </li>

                </ul>

                {/* Profile */}

                <div className="navbar-profile">

                    <div className="navbar-avatar-box">

                        {userInitial}

                    </div>

                </div>

            </div>

        </nav>

    );

}

export default AppNavbar;