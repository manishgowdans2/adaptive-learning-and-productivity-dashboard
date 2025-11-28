import { useNavigate } from "react-router-dom";

function Navbar() {

    const Navigate = useNavigate();
    
    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3 shadow-sm">
            <a className="navbar-brand fw-bold fs-3" href="#">
                Learning & Productivity Dashboard
            </a>

            <button className="navbar-toggler"
            type="button"
            data-bs-toggle = "collapse"
            data-bs-target = "#navbarNav">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                <ul className="navbar-nav gap-2">
                <li className="nav-item">
                    <a className="btn btn-outline-light px-3" href="#">Login</a>
                </li>
                <li className="nav-item">
                    <a className="btn btn-outline-light px-3"
                    onClick={() => Navigate("/signup")}
                    >Sign Up</a>
                </li>
                </ul>
            </div>

        </nav>    
    )
}

export default Navbar;