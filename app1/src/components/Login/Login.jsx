import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState([{email: '', password: ''}[0]]);
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted', formData);
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === formData.email && u.password === formData.password);
        if (user) {
            navigate('/Home');
        } else {
            alert('Invalid credentials');
        }
        setFormData({email: '', password: ''});
    }
    return (
    <div className="container-login">
        <form id="login-form" onSubmit={handleSubmit}>
            <div><input id='Email' type="email" placeholder="Email" name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required /></div>
            <div><input id='Password' type="password" placeholder="Password" name="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required /></div>
            <button type="submit">sign-in</button> 
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus ab dolorem <Link to="/SignUp"><span>create account</span></Link></p>
        </form>

        
    </div>
    )
}
