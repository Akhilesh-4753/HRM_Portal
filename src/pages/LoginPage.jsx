import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../api/axios";
import { useAuth } from "../context/Authcontext";
import { FiMail, FiLock, FiLogIn } from "react-icons/fi";

function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.email || !form.password) {
            toast.error("Please fill in all fields.");
            return;
        }
        setLoading(true);
        try {
            const res = await loginUser(form);
            if (res.data.success) {
                const { user, access_token } = res.data.data;
                login(user, access_token);
                toast.success(`Welcome back, ${user.first_name}!`);
                navigate("/departments");
            } else {
                toast.error(res.data.message || "Login failed.");
            }
        } catch (err) {
            const msg =
                err.response?.data?.message || "Invalid credentials. Please try again.";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">
                        <span>HRM</span>
                    </div>
                    <h2>Welcome back</h2>
                    <p>Sign in to your account to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group-custom">
                        <FiMail className="input-icon" />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            value={form.email}
                            onChange={handleChange}
                            autoComplete="email"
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
                            autoComplete="current-password"
                        />
                    </div>

                    <button type="submit" className="btn-auth" disabled={loading}>
                        {loading ? (
                            <span className="spinner-border spinner-border-sm me-2" />
                        ) : (
                            <FiLogIn className="me-2" />
                        )}
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Create one</Link>
                </p>
            </div>
        </div>
    );
}

export default LoginPage;