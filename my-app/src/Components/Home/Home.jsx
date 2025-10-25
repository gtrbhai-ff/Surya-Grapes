import React, { useState } from 'react'
import "./Home.css"
import search_icon from "../../assets/search_icon.png"
import { fruits } from '../Fruits/Fruits'
import { Link } from 'react-router-dom'

function Home() {

    const [input, setinput] = useState("")
    const [fruit, setfruit] = useState("")
    const [invalid, setinvalid] = useState("")

    function handlesearch() {
        console.log("clicked", input);

        const Fruit = fruits.find((f) =>
            f.name.toLocaleLowerCase() === input.trim().toLocaleLowerCase()
        )

        if (Fruit) {
            setfruit(Fruit)
            setinvalid("")
            console.log(`${Fruit.name} is available at ₹${Fruit.price}/kg`);
        } else {
            setinvalid(`${input} is not available`)
            console.log(`${input} is not available`);
        }

        setinput("")
    }

    return (
        <section className="text-gray-600 body-font">
            <div className="container px-5 py-15 mx-auto">
                <div className="flex flex-col">
                    <div className="h-1 bg-gray-200 rounded overflow-hidden">
                        <div className="w-24 h-full bg-indigo-500"></div>
                    </div>
                    <div className="flex flex-wrap sm:flex-row flex-col py-6 mb-12">
                        <h1 className="sm:w-2/5 text-gray-900 font-medium title-font text-2xl mb-2 sm:mb-0">
                            SURYA'S FRUIT SHOP
                        </h1>
                        <p className="sm:w-3/5 leading-relaxed text-base sm:pl-10 pl-0">
                            Surya Fruit Shop offers farm-fresh, high-quality fruits packed with taste and nutrition.
                            From seasonal favorites to everyday essentials.
                        </p>
                    </div>
                    <div className="search">
                        <input type='text' placeholder='search...' value={input} onChange={(e) => setinput(e.target.value)} />
                        <img src={search_icon} alt='' onClick={handlesearch} />
                    </div>
                </div>


                {fruit ? (
                    <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4" key={fruit.id} id='fruit'>
                        <div className="p-4 md:w-1/3 sm:mb-0 mb-6">
                            <div className="rounded-lg h-64 overflow-hidden">
                                <Link to={`/fruitdetail/${fruit.id}`}>
                                    <img
                                        alt="content"
                                        className="object-cover object-center h-full w-full"
                                        src={fruit.img}
                                    />
                                </Link>
                            </div>
                            <h2 className="text-xl font-medium title-font text-gray-900 mt-5">
                                {fruit.name}
                            </h2>
                            <p className="text-base leading-relaxed mt-2">
                                {fruit.description}
                            </p>
                            <Link to={`/fruitdetail/${fruit.id}`}>
                                <a className="text-indigo-500 inline-flex items-center mt-3">
                                    Buy Now
                                    <svg
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        className="w-4 h-4 ml-2"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M5 12h14M12 5l7 7-7 7"></path>
                                    </svg>
                                </a>
                            </Link>
                        </div>
                    </div>

                )
                    : <h1>{invalid}</h1>}

            </div>
        </section>

    )
}

export default Home
