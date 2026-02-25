import React from 'react'
import './CartItem.css'
import { useState } from 'react'
import { useEffect } from 'react'
export default function Cartitem() {
    const [cartItems, setCartItems] = useState([]);
    useEffect(()=>{
        const savedCartItems = localStorage.getItem('cartItems');
        if(savedCartItems){
            setCartItems(JSON.parse(savedCartItems));
        }
        
    },[])
    return (
    <div className='cartitem'>
        <h1>Shpping Cart</h1>
        {cartItems.map((item)=>
        <div className='cartitem-container'>
            <div className='cartitem-image'>
                <img src={item.image} alt={item.title} />
            </div>
            <div className='cartitem-details'>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <h3>{item.price}$</h3>
            </div>
            <button onClick={()=>{
                const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
                const updatedCartItems = cartItems.filter(cartItem => cartItem.id !== item.id);
                localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));
                setCartItems(updatedCartItems);
            }}>Remove</button>
        </div>
        )}
        <div className='cartitem-total'>
            <h2>Total: {cartItems.reduce((total, item) => total + item.price, 0)}$</h2>
            <button>Checkout</button>
        </div>
    </div>
    )
}
