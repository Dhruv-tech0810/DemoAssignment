import DownStyles from "./DownBody.module.css"
import style from "./Body1.module.css";
import { RiResetLeftLine } from "react-icons/ri";

const Body1 = ({totalItems, filterType, setFilterType, resetFilterType})=>{

    return (
        <>
           <center>
                <div className={style.BodyHeading}>
                    <h1>Discover The Best Properties</h1>
                </div>
                <div className={style.Dfortext}>
                    <div><p className={style.DP1}>Developer</p></div>
                    <div><p className={style.DP1}>Type</p></div>
                </div>
         
                <div className={style.Dropdowns}>
                    <select 
                     name="property_type" 
                     style={{color: "black"}}  
                     id="property_type" className={style.Dropdown1}
                     value={filterType} 
                     onChange={(e)=>setFilterType(e.target.value)}>
                        <option value="" disabled hidden>
                            Select Property Type
                        </option>
                        <option value="Residential" style={{color: "white" , backgroundColor: "black"}} >Residential</option>
                        <option value="Commercial" style={{color: "white" , backgroundColor: "black"}}>Commercial</option>
                    </select>
                        
                    <select name="property_type" style={{color: "black"}}  id="property_Names" className={style.Dropdown2}>
                        <option value="Appartment" style={{color: "white" , backgroundColor: "black"}} >Appartments</option>
                        <option value="Office" style={{color: "white" , backgroundColor: "black"}}>Office</option>
                    </select>
                </div>

            <div>
                <div className={style.strip1}>
                    <div className={style.fonts1}>
                        <p>{totalItems} Properties found</p>
                    </div>
                    <div className={style.fonts1}>
                       <button className={style.resetButton} onClick={resetFilterType}><RiResetLeftLine />Reset All Filters</button>
                    </div>
                </div>
                <div className={style.strip2}></div>
            </div>
            </center> 
        </>
    );
}

export default Body1;