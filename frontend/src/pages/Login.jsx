// ==========================================
// Login Page
// ==========================================

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../services/authService";

function Login() {

    // Form State
    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    // Login Function
    async function handleLogin(e) {

        e.preventDefault();

        try {

            await login(email, password);

            // Login Success
            navigate("/home");

        }

        catch (error) {

            alert(error.message);

        }

    }

    return (

        <main>

            <h1>Login</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">

                    Login

                </button>

            </form>

        </main>

    );

}

export default Login;