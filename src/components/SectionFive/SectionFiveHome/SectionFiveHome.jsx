import styles from "./SectionFiveHome.module.css"
import { VscArrowRight, VscArrowLeft } from "react-icons/vsc";
import Card4 from "../../Cards/Card4/Card4"
import img from "../../../image/blogThumb1_2.webp"
import img1 from"../../../image/blogProfile1_1.webp"
import img2 from "../../../image/blogThumb1_3.webp"
import img3 from "../../../image/blogThumb1_1.webp"
import img4 from "../../../image/blogProfile1_2.webp"
import img5 from "../../../image/blogProfile1_3.webp"
const cardData =[
    {
        image:img,
        category :"Uncategorized",
        date:"MARCH 14,2024",
        title:"Best And Fastest Data Server Ever",
        image1:img1,
        author:"Admin",
    },
    {
        image:img2,
        category :"Uncategorized",
        date:"MARCH14,2024",
        title:"Live Won't One Beast Air Over Above All",
        image1:img4,
        author:"Admin",
    },{
        image:img3,
        category :"Uncategorized",
        date:"MARCH29,2024",
        title:"Attentive Was Born In 2015 Help Sales Teams",
        image1:img5,
        author:"Admin",
    }
 ]
function SectionFiveHome() {
    return (
        <div className="continar">
            <div className={styles.SectionFiveHome}>
                <div className={styles.HeadSectionFiveHome}>
                    <div>
                        <p><VscArrowLeft />  BLOG & NEWS  <VscArrowRight /></p>
                        <h1>Featurd News And Insights </h1>
                    </div>
                    <div className={styles.btnOnSectionFiveHome}>
                        <button>
                            <VscArrowLeft/>
                        </button>
                        <button>
                            <VscArrowRight/>
                        </button>
                    </div>
                </div>
                <div className={styles.SectionFiveHomeGropCard}>{
                    cardData.map((item,index)=>(
                        <Card4 
                            key={index}
                            image={item.image}
                            category={item.category}
                            date={item.date}
                            title={item.title}
                            image1={item.image1}
                            author={item.author}
                        />
                    ))
                    }
                </div>
            </div>
            
        </div>
    )
}

export default SectionFiveHome