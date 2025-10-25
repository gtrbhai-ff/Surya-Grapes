import React from 'react'
import "./Cart.css"
import watermelon from '../../assets/watermelon.jpeg';
import { Link } from 'react-router-dom';


function Cart({ cart, increaseQuantity, decreaseQuantity, removeItem }) {

    function buy(name) {
        alert(`Sucessfully buyed ${name}`)
    }

    return (
        <div className='cart-sec'>

            <h1>Cart</h1>

            <div className='cart'>

                {
                    cart.length > 0 ? cart.map((f) => {
                        return (
                            <div className="img" key={f.id}>

                                <img src={f.img} alt='' />

                                <div className="item-detail">
                                    <h2>{f.name}</h2>
                                    <h3>Price : {f.price} / kg</h3>
                                    <h3>Weight: {f.weight === "" ? "1 KG" : f.weight}</h3>
                                    <h3>Price: {f.weight === "2 KG" ? f.price * 2 * f.quantity : f.weight === "500 GM" ? f.price / 2 * f.quantity : f.weight === "250 GM" ? f.price / 4 * f.quantity : f.price * f.quantity}</h3>
                                    <h3>Quantity : {f.quantity}</h3>
                                    <div className="btn">
                                        <button onClick={() => increaseQuantity(f.id, f.weight)}>+</button>
                                        <button onClick={() => decreaseQuantity(f.id, f.weight)}>-</button>
                                    </div>
                                    <button className='remove' onClick={() => removeItem(f.id, f.weight)}>Remove</button>

                                    <Link to='/'><div className="buy" onClick={() => buy(f.name)}>Buy</div></Link>
                                    
                                </div>

                            </div>
                        )
                    }) : <h6>Cart is Empty</h6>
                }
            </div>



        </div>
    )
}

export default Cart
