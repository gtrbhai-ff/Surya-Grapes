import React from 'react'
import "./Navbar.css"
import cart_icon from "../../assets/cart_icon.png"
import { Link } from 'react-router-dom'

function Navbar({cart}) {
  return (
    <div id='navbar'>
      <div id="title">
        <Link to='/'><h1>Fruits Shop</h1></Link>
        <hr />
      </div>
      <div id="img">
        <Link to='/cart'><img src={cart_icon} alt='' /></Link>
        <p><sup>{cart.length}</sup></p>
      </div>
    </div>
  )
}

export default Navbar
