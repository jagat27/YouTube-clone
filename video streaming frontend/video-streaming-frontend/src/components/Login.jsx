import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        username: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    function handleChange(e) {

        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });

    }

    async function login(e) {

        e.preventDefault();

        try {

            const response = await fetch("http://localhost:9876/userservice/users/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(loginData)

            });

const result = await response.text();

if (response.ok) {

    localStorage.setItem("token", result);

    setMessage("Login Successful!");

    navigate("/home");

} else {

    setMessage(result || "Invalid username or password");

}

        } catch (error) {

            console.error(error);
            setMessage("Unable to connect to server.");

        }

    }

    return (

        <div className="login-page">

            <header className="top-bar">
                <div className="logo">
                    <span className="logo-red">▶</span>
                    <span className="logo-text">VideoStream</span>
                </div>
            </header>

            <div className="login-card">

                <h2>Sign in</h2>

                <form onSubmit={login}>

                    <label>Username</label>

                    <input
                        type="text"
                        name="username"
                        placeholder="Enter username"
                        value={loginData.username}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={loginData.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">

                        Sign In

                    </button>

                </form>

                <p
                    style={{
                        color: "red",
                        textAlign: "center",
                        marginTop: "15px"
                    }}
                >
                    {message}
                </p>

                <div className="register-link">

                    New user?

                    <Link to="/register">

                        Create an account

                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Login;