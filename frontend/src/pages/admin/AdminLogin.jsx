
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { adminLogin } from "../../services/campusAPI";

export default function AdminLogin() {
    const navigate = useNavigate();

    const [credentials, setCredentials] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            // Authenticate using the backend.
            const result = await adminLogin(credentials);

            // Save the actual JWT token.
            sessionStorage.setItem(
                "adminToken",
                result.token
            );

            // Save the authenticated admin username.
            sessionStorage.setItem(
                "adminUsername",
                result.username
            );

            // Proceed to the admin dashboard.
            navigate("/admin/dashboard");

        } catch (error) {
            setError(error.message || "Login failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#f1f5f9"
        }}>
            <form
                onSubmit={handleLogin}
                style={{
                    width: "calc(100% - 2rem)",
                    maxWidth: "350px",
                    padding: "30px",
                    background: "white",
                    borderRadius: "12px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
                }}
            >
                <h2 style={{ textAlign: "center" }}>
                    GNC Admin Login
                </h2>

                <label>Username</label>

                <input
                    name="username"
                    value={credentials.username}
                    onChange={handleChange}
                    required
                    autoComplete="username"
                    style={{
                        width: "100%",
                        padding: "10px",
                        margin: "8px 0 15px",
                        boxSizing: "border-box"
                    }}
                />

                <label>Password</label>

                <input
                    type="password"
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    style={{
                        width: "100%",
                        padding: "10px",
                        margin: "8px 0 15px",
                        boxSizing: "border-box"
                    }}
                />

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "12px",
                        background: loading ? "#94a3b8" : "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: loading ? "not-allowed" : "pointer"
                    }}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}
