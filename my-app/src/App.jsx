import React, { useState } from 'react'
import Home from './Components/Home/Home'
import Footer from './Components/Footer/Footer'
import Fruitsdetails from './Components/Fruitsdetails/Fruitsdetails'
import { Routes, Route } from "react-router-dom"
import Navbar from './Components/Navbar/Navbar'
import { fruits } from './Components/Fruits/Fruits'
import Cart from './Components/Cart/Cart'

function App() {

  const [cart, setcart] = useState([])

  function handlecart(id, selectedWeight) {

    const found = fruits.find((f) => f.id === id);
    // console.log(found);
    // setcart([...cart, found])
    
    // weight

    setcart((prevCart) => {
      const existing = prevCart.find((item) => item.id === id && item.weight === selectedWeight);

      if (existing) {
        // increase cart quantity if same fruit + same weight
        return prevCart.map((item) =>
          item.id === id && item.weight === selectedWeight
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // add fruit with selected weight
        return [...prevCart, { ...found, weight: selectedWeight, quantity: 1 }];
      }
    });
  }

  // -------------------------------------------------------------------------------------------------------------

  function increaseQuantity(id, weight) {
    setcart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.weight === weight ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(id, weight) {
    setcart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1 && item.weight === weight
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  function removeItem(id, weight) {
    setcart((prevCart) => prevCart.filter((item) => !(item.id == id && item.weight === weight)))
  }


  return (
    <div>
      <Navbar cart={cart} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fruitdetail/:id" element={<Fruitsdetails handlecart={handlecart} />} />
        <Route path='/cart' element={<Cart cart={cart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} removeItem={removeItem} />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
