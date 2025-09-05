import React, { useState ,useRef} from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const API_URL = 'http://localhost:5000';

function Register(){
    const [name,setName]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const passwordRef = useRef(null);
    const loginButtonRef = useRef(null);

    const navigate=useNavigate();

    const handleRegister=async ()=>{
        setLoading(true);
        try{
            const res=await fetch(`${API_URL}/register`,{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({name,password})

            });
            const data=await res.json();
            if (!res.ok) throw new Error (data.error || 'Register failed');
            
            navigate('/');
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
            handleRegister();
        }
    };

    const handleAdmin=()=>{
        navigate("/admin")
    }

    const handleLogin=()=>{
        navigate("/")
    }

    return (
        <div className="root">
            <div className="container">
                <div className="main">
                    <input type="text" placeholder="enter username" value={name} onChange={(e)=> setName(e.target.value)} onKeyDown={handleNameKeyDown}/>
                    <div className="input-with-checkbox">
                        <input required type={showPassword ? 'text':'password'} placeholder="enter password" value={password} onChange={(e)=> setPassword(e.target.value)} onKeyDown={handlePasswordKeyDown} ref={passwordRef}/>
                        <input className="inside-checkbox" type="checkbox" id='showPassword' checked={showPassword} onChange={()=> setShowPassword(!showPassword)}/>
                    </div>
                    <button onClick={handleRegister} ref={loginButtonRef}>{loading ? "Logging in..." : "Register"}</button>
                </div>
                <div className="error_message">
                    {error && <p className="message">{error}</p>}
                </div>
                <div className="navigate">
                    <button onClick={handleAdmin}>Admin</button>
                    <button onClick={handleLogin}>Login</button>
                </div>
            </div>
        </div>
    )


}

export default Register;