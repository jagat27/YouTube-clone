import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");

    function handleChange(e){

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    }

    async function register(e){

        e.preventDefault();

        if(user.password !== user.confirmPassword){

            setMessage("Passwords do not match.");
            return;

        }

        try{

            const response = await fetch("http://localhost:9876/userservice/users/register",{

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    username:user.username,
                    email:user.email,
                    password:user.password
                })

            });

            const result = await response.text();

            if(response.ok){

                setMessage("Registration Successful!");

                setTimeout(()=>{

                    navigate("/");

                },1500);

            }else{

                setMessage(result);

            }

        }catch(error){

            setMessage("Unable to connect to server.");

        }

    }

    return(

        <div className="register-page">

            <header className="top-bar">

                <div className="logo">

                    <span className="logo-red">▶</span>

                    <span className="logo-text">
                        VideoStream
                    </span>

                </div>

            </header>

            <div className="register-card">

                <h2>Create Account</h2>

                <form onSubmit={register}>

                    <label>Username</label>

                    <input
                        type="text"
                        name="username"
                        placeholder="Choose a username"
                        value={user.username}
                        onChange={handleChange}
                        required
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={user.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Create password"
                        value={user.password}
                        onChange={handleChange}
                        required
                    />

                    <label>Confirm Password</label>

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        value={user.confirmPassword}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">

                        Create Account

                    </button>

                </form>

                <div className="message">

                    {message}

                </div>

                <div className="login-link">

                    Already have an account?

                    <Link to="/">

                        Sign In

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Register;