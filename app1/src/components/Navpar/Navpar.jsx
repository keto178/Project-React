import React from 'react'
import './Navpar.css'
import search_icon from "../../assets/New folder/search_icon.png"
import basket_icon from "../../assets/New folder/basket_icon.png"
import logo from "../../assets/New folder/logo.png"
import { Link } from 'react-router-dom'
export default function Navpar() {
    return (
    <div className="contenar_navpar">
        <Link to="/Home"><img src={logo} alt="Logo" /></Link>
        <ul>
            <li><Link to="/Home">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
        </ul>
            <div className='contenar_navpar_icons'>
                <img src={search_icon} alt="Search Icon" className="search-icon" /> 
                <Link to="/cart"><img  src={basket_icon} alt="Basket Icon" className="basket-icon" /></Link>
            </div>
            <div>
                <Link to="/Login"><button className="sign-in-button">sign-in</button></Link>
                <Link to="/SignUp"><button className="sign-up-button">sign-up</button></Link>
            </div>
            
    </div>
    

)
}
