import React, { useState ,useRef } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";


const API_URL = 'http://localhost:5000'; 

function Login(){
    const [name,setName]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const passwordRef = useRef(null);
    const registerButtonRef = useRef(null);


    const navigate = useNavigate();

    const handleLogin=async ()=>{
        setLoading(true);
        try{
            const res=await fetch(`${API_URL}/login`,{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({name,password})

            });
            const data=await res.json();
            if (!res.ok) throw new Error (data.error || 'Login failed');

            localStorage.setItem('access_token',data.access_token);
            setError('');
            navigate('/dashboard');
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
            handleLogin();
        }
    };

    const handleAdmin=()=>{
        navigate("/admin");
    }

    const handleRegister=()=>{
        navigate("/register");
    }

    return (
        <div className="root">
            <div className="container">
                <div className="main">
                    <input required type="text" placeholder="enter username" value={name} onChange={(e)=> setName(e.target.value)} onKeyDown={handleNameKeyDown}/>
                    <div className="input-with-checkbox">
                        <input required type={showPassword ? 'text':'password'} placeholder="enter password" value={password} onChange={(e)=> setPassword(e.target.value)} onKeyDown={handlePasswordKeyDown} ref={passwordRef}/>
                        <input className="inside-checkbox" type="checkbox" id='showPassword' checked={showPassword} onChange={()=> setShowPassword(!showPassword)}/>
                    </div>
                    <button onClick={handleLogin} disabled={loading} ref={registerButtonRef}>{loading ? "Logging in..." : "Login"}</button>
                </div>
                <div className="error_message">
                    {error && <p className="message">{error}</p>}
                </div>
                <div className="navigate">
                    <button onClick={handleAdmin}>Admin</button>
                    <button onClick={handleRegister}>Register</button>
                </div>
            </div>
        </div>
    )


}

export default Login;