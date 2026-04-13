import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiMail, FiLock, FiUser, FiUserPlus } from "react-icons/fi";

function SignUpPage() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.password) {
            toast.error("Please fill in all fields.");
            return;
        }
        toast.success("Account created! Please sign in.");
        navigate("/");
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">
                        <span>HRM</span>
                    </div>
                    <h2>Create account</h2>
                    <p>Get started with your HRM portal</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group-custom">
                        <FiUser className="input-icon" />
                        <input
                            type="text"
                            name="name"
                            placeholder="Full name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group-custom">
                        <FiMail className="input-icon" />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group-custom">
                        <FiLock className="input-icon" />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn-auth">
                        <FiUserPlus className="me-2" />
                        Create Account
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/">Sign in</Link>
                </p>
            </div>
        </div>
    );
}

export default SignUpPage;