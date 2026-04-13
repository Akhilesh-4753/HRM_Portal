import { useAuth } from "../context/Authcontext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiLogOut, FiGrid } from "react-icons/fi";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        toast.info("You have been logged out.");
        navigate("/");
    };

    return (
        <nav className="app-navbar">
            <div className="navbar-brand">
                <FiGrid className="brand-icon" />
                <span>HRM Portal</span>
            </div>
            <div className="navbar-right">
                {user && (
                    <>
                        <div className="user-badge">
                            <div className="user-avatar">
                                {user.first_name?.[0]}{user.last_name?.[0]}
                            </div>
                            <div className="user-info">
                                <span className="user-name">{user.full_name}</span>
                                <span className="user-role">{user.roles?.[0]}</span>
                            </div>
                        </div>
                        <button className="btn-logout" onClick={handleLogout}>
                            <FiLogOut />
                            <span>Logout</span>
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;