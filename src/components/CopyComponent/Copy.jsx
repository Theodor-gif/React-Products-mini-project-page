import Style from './Copy.module.css'

function Copy(){
    return(
        <div className={Style.container}>
            <small>Copyright &copy; {new Date().getFullYear()} WebStore | CREATE BY <a href='' target='_blank'>TM WebDesign</a></small>
        </div>
    );
}

export default Copy