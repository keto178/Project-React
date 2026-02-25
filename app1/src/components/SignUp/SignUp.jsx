import { useState, useEffect } from 'react'
import { Link  } from 'react-router-dom'
import './Sign-Up.css'
export default function SignUp() {


    const [formData, setFormData] = useState(() => {
        const saved = localStorage.getItem('formData');
        return saved ? JSON.parse(saved) : {
            name: '',
            email: '',
            password: ''
        };
    });

    useEffect(() => {
        localStorage.setItem('formData', JSON.stringify(formData));
    }, [formData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted', formData);
        const users = JSON.parse(localStorage.getItem('users')) || [];
        users.push(formData);
        localStorage.setItem('users', JSON.stringify(users));
        setFormData({name: '', email: '',password: ''});
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,[name]: value
        }));
    }
    
    return (
    <div className="container-signup">
        <form id="signup-form" onSubmit={handleSubmit}>
            <div><input id='Name' type="text" placeholder="Name" name="name" value={formData.name} onChange={handleChange} required /></div>
            <div><input id='Email' type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} required /></div>
            <div><input id='Password' type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} required /></div>
            <Link to="/Login"><button  type="submit">sign-up</button></Link>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus ab dolorem <Link to="/Login"><span>sign-in</span></Link> </p>
        </form>
    </div>
    )
}
