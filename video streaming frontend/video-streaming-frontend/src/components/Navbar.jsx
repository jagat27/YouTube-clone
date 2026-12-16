import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar(){

    return(

        <header className="navbar">

            <div className="logo">

                <span className="play">▶</span>

                <span className="title">

                    VideoStream

                </span>

            </div>

            <input
                className="search"
                type="text"
                placeholder="Search videos..."
            />

            <div className="nav-links">

                <Link to="/upload">

                    Upload

                </Link>

                <Link to="/">

                    Logout

                </Link>

            </div>

        </header>

    );

}

export default Navbar;