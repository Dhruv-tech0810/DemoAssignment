import style from "./Posts.module.css"
import { SlLocationPin } from "react-icons/sl";
import propertyImage from "../public/property.jpg"

const Posts = ( {properties} ) =>{
    return (
    <div className={style.PostArea}>
      {properties.map((item) => (
        <div key={item.name} style={{ width: "18rem" }} className={style.card}>
          
          <img src={propertyImage} className={style.cardImg} alt="property" />

          <div className="card-body text-start">
            <h6 className="card-title">{item.name}</h6>

            <p className={style.txt1}>By {item.owner}</p>

            <p className="card-text">
              <SlLocationPin /> {item.location}
            </p>

            <p className={style.ruppeeText}>{item.price}</p>

            <div className={style.btnClass}>
              <a href="#" className={style.btn2}>Contact</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
export default Posts;