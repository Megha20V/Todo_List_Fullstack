import React, { useRef, useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const API_URL = 'http://localhost:5000'; 

function Admin(){
    const [name,setName]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    
    const passwordRef = useRef(null);
    const adminButtonRef = useRef(null);
    const navigate=useNavigate();

    const handleAdmin=async ()=>{
        setLoading(true);
        try{
            const res=await fetch(`${API_URL}/admin`,{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({name,password})

            });
            const data=await res.json();
            if (!res.ok) throw new Error (data.error || 'Login failed');

            localStorage.setItem('access_token',data.access_token);
            setError('');
            navigate('/adminDashboard');
        }catch(err){
            setError(err.message);
            setTimeout(() => {
                setError('');
            }, 2000);
        }
        finally {
            setLoading(false);
        }
    }

    const handleNameKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            passwordRef.current?.focus();
        }
    };

    const handlePasswordKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAdmin();
        }
    };

    const handleLogin=()=>{
        navigate("/")
    }

    const handleRegister=()=>{
        navigate("/register")
    }

    return (
        <div className="root">
            <div className="container">
                <div className="main">
                    <input type="text" placeholder="enter username" onKeyDown={handleNameKeyDown} value={name} onChange={(e) => setName(e.target.value)}/>
                    <input type="text" placeholder="enter password" onKeyDown={handlePasswordKeyDown} ref={passwordRef} value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <button onClick={handleAdmin} ref={adminButtonRef} disabled={loading}>{loading ? 'Logging in...' : 'Admin'}</button>
                </div>
                <div className="error_message">
                    {error && <p className="message">{error}</p>}
                </div>
                <div className="navigate">
                    <button onClick={handleLogin}>Login</button>
                    <button onClick={handleRegister}>Register</button>
                </div>
            </div>
        </div>
    )


}

export default Admin;