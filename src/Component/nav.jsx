import style from "./NavBar.module.css";
const NavBar = () =>{
    return(
        <>
            <div className={style.NavContainer}>
                <h1 className={style.Heading1}>.Dev</h1>
                <div className={style.ListofNav}>
                        <a className={style.a}href="#" style={{textDecoration:"none" , color:"white"}}>Home</a>
                        <a href="#" style={{textDecoration:"none" , color:"white"}}>Listing</a>
                        <a href="#" style={{textDecoration:"none" , color:"white"}}>About US</a>
                </div>
                <div className="button">
                    <button className={style.Btn1} id="Contactus">Contact</button>
                </div>
            </div>
        </>
    )
}

export default NavBar;