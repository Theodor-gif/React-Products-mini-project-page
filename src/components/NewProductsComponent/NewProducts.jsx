import ImageOne from '../../assets/image-one.png'
import ImageTwo from '../../assets/image-two.png'
import ImageThree from '../../assets/image-three.png'
import ImageFour from '../../assets/image-four.png'
import ImageFive from '../../assets/image-five.png'
import ImageSix from '../../assets/image-six.png'
import ArrowBtn from '../../assets/arrow-btn.png'

import { useState } from 'react'
import Style from './NewProducts.module.css'

function NewProducts(){
    const [images, setImages] = useState([
        { id: 1, image: ImageOne, name: "Shoe leather", price: 120.00},
        { id: 2, image: ImageTwo, name: "Black T-Shirt", price: 35.00},
        { id: 3, image: ImageThree, name: "Tuxedo outfit", price: 289.99},
        { id: 4, image: ImageFour, name: "Casual outfit", price: 180.99},
        { id: 5, image: ImageFive, name: "Casual outfit", price: 89.00},
        { id: 6, image: ImageSix, name: "Orange hoodie", price: 55.00}
    ])

    const [index, setIndex] = useState(0) 
    const visibleCount = 3                 

    function handleLeft(){
        setIndex(prev => Math.max(prev - 1, 0))
    }

    function handleRight(){
        setIndex(prev => Math.min(prev + 1, images.length - visibleCount))
    }

    return(
        <div>
            <div className={Style.mainContainer}>
                <h2>New Products</h2>
                <div className={Style.main}>
                    <button
                        type='button'
                        className={Style.btn}
                        onClick={handleLeft}
                        disabled={index === 0}
                    >
                        <img className={Style.arrow} src={ArrowBtn} height='50' alt='arrowLeft'/>
                    </button>

                    <div className={Style.imagesContainer}>
                        {images.slice(index, index + visibleCount).map((element) => (
                            <div key={element.id} className={Style.productContainer}>
                                <img src={element.image} alt={`product-${element.id}`} height='150'/>
                                <h3>{element.name}</h3>
                                <p>{element.price.toFixed(2)} &euro;</p>
                            </div>
                        ))}
                    </div>

                    <button
                        type='button'
                        className={Style.btn}
                        onClick={handleRight}
                        disabled={index >= images.length - visibleCount}
                    >
                        <img src={ArrowBtn} height='50' alt='arrowRight'/>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default NewProducts