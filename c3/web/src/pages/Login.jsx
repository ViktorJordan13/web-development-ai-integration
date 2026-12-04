import { useState } from "react";
import { useNavigate } from "react-router";

import api from "../api/axios";

export default function Login() {
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ error, setError ] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault(); // da ne se refreshira stranata
        setError("");

        try{

            const res = await api.post("/api/auth/login", {email, password });

            //tokenot go cuvame vo browserot - api.js go dodava na sekoe sledno baranje
            localStorage.setItem("token", res.data.token);
            navigate("/");
        }catch(err){
            // axios frla greska za 400/401/500 - porakata od backend-ot e vo err.response.data.error
            setError(err.response?.data?.error || "Nema odgovor od serverot");
        }
    };

    return (
        <form className="card" onSubmit={handleSubmit}>
            <h1>Login</h1>

            <input type="email" placeholder="Email" value={email} onChange={(e) =>
                setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) =>
                setPassword(e.target.value)} required />

            {error && <p className="error">{error}</p>}

            <button type="submit">Login</button>

        </form>
    );
}
