import React, { useEffect } from 'react'
import { useState } from 'react'
import './Home.css'
// https://fakestoreapi.com/products
export default function Home() {
  const [content, setContent] = useState([]);
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(json => setContent(json))
  })
  return (
    <div className='home_contenar'>

      <div className='contenar'>
        {content.map((item)=>
          <div className='contenar-content' key={item.id}>
            
              <img src={item.image} alt={item.title} />
            
            <div className='text-container'>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <h3>{item.price}$</h3>
              <p>{item.category}</p>
              <button className='add-to-cart' onClick={()=>{
                const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
                cartItems.push(item);
                localStorage.setItem('cartItems', JSON.stringify(cartItems));
              }}>Add to Cart</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
