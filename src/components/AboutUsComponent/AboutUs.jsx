import Style from './AboutUs.module.css'

function AboutUs(){
    return(
        <div>
            <div className={Style.titleContainer}>
                <h2>About Us</h2>
            </div>
            <div className={Style.mainContainer}>
                <div className={Style.logoContainer}>
                    <h3 className={Style.logo}><a href='' target='_blank'>Logo</a></h3>
                </div>
                <div className={Style.descriptionContainer}>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima in magnam vero ab corporis repellendus officia eligendi atque totam deleniti, error excepturi eos voluptates beatae quas quisquam expedita ullam. Eligendi!</p>
                </div>
            </div>
        </div>
    );
}

export default AboutUs