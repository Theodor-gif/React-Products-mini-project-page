import TshirtOne from './Images/T-ShirtOne.png'
import TshirtTwo from './Images/T-ShirtTwo.png'
import TshirtThree from './Images/T-ShirtThree.png'
import TuxedoOne from './Images/TuxedoOne.png'
import TuxedoTwo from './Images/TuxedoTwo.png'
import TuxedoThree from './Images/tuxedoThree.png'

import { useState } from 'react'
import Style from './MainProducts.module.css'


function MainProducts(){

    const [productsOne, setProductsOne] = useState([
        {id: 1, image: TshirtOne, name: "T-Shirt One", price: 20.00},
        {id: 2, image: TshirtTwo, name: "T-Shirt Two", price: 35.00},
        {id: 3, image: TshirtThree, name: "T-Shirt Three", price: 25.00}
    ])

    const [productsTwo, setProductsTwo] = useState([
        {id: 1, image: TuxedoOne, name: "Shirt One", price: 67.00},
        {id: 2, image: TuxedoTwo, name: "Shirt Two", price: 55.00},
        {id: 3, image: TuxedoThree, name: "Shirt Three", price: 89.99}
    ])


    return(
        <div>
            <div className={Style.titleContainer}>
                <h2>Main Products</h2>
            </div>
            <div className={Style.productContainer}>
                {productsOne.map((element) => (
                    <figure key={element.id}>
                        <img src={element.image} height='150' alt={element.name}/>
                        <figcaption>{element.name}</figcaption>
                        <p>{element.price.toFixed(2)} &euro;</p>
                    </figure>
                ))}
            </div>
            <div className={Style.productContainer}>
                {productsTwo.map((element) => (
                    <figure key={element.id}>
                        <img src={element.image} height='150' alt={element.name}/>
                        <figcaption>{element.name}</figcaption>
                        <p>{element.price.toFixed(2)} &euro;</p>
                    </figure>
                ))}
            </div>
        </div>
    );
}

export default MainProducts