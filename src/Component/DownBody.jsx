import Styles from "./DownBody.module.css"
const Circles = ({numberOfPages, setSelectedPage}) =>{
    const arr = Array.from({ length: numberOfPages }, (_, i) => i + 1)
    return(
        <center>
            <div  className={Styles.SlideContainer}>
                {arr.map((ele)=>(
                    <div key={ele} className={Styles.containerBal}>
                        <button className={Styles.slidetext} onClick={()=>setSelectedPage(ele)}>{ele}</button>
                    </div>
                ))} 
            </div>
        </center>
    )
}
export default Circles;