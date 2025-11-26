import image1 from '../assets/images/bride.jpeg';
import image2 from '../assets/images/bride2.jpeg';
import image3 from '../assets/images/bride3.jpeg';
import image4 from '../assets/images/couple.jpeg';
import image5 from '../assets/images/couple2.jpeg';
import image6 from '../assets/images/sam.png';
import image7 from '../assets/images/sam2.png';
import image8 from '../assets/images/sam3.jpeg';
import image9 from '../assets/images/sam4.jpeg';
import image10 from '../assets/images/samuel.jpeg';

let ImageArray = [
    image1, 
    image2,
    image10,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9
]


function Card({image}){
    return(
        <div style={{
            width:'48%', 
            height:'240x',
            margin:'2px',
            boxShadow: '2px 2px 2px solid gray'
        }}>
            <img  style={{
                        width:'100%',
                        height:'100%',
                    }} src={image}/>
        </div>
    )
}

function Gallery(){
    return(
        <div>
             <div> <p style={{
                maxLines:2,
                fontSize:'2em',
                fontWeight:'bold'
            }}>29th November, 2025</p></div>
           <div style={{
                display:'flex',
                flexDirection:'row',
                flexWrap:'wrap'}}>
                    {ImageArray.map((image) => <Card image={image}/>)}                
            </div>
        </div>
    )
}

export default Gallery;