import Style from './Navbar.module.css'

function Navbar(){
    return(
        <div className={Style.main}>
            <div className={Style.logoContainer}>
                <h3 className={Style.logo}><a href='' target='_blank'>Logo</a></h3>
            </div>
            <ul className={Style.list}>
                <li className={Style.listItem}><a href='' target='_blank'>Home</a></li>
                <li className={Style.listItem}><a href='' target='_blank'>Products</a></li>
                <li className={Style.listItem}><a href='' target='_blank'>Contact</a></li>
                <li className={Style.listItem}><a href='' target='_blank'>About Us</a></li>
            </ul>
        </div>
    );
}

export default Navbar