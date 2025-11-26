import { useState } from "react";
import Image from '../assets/images/sam2.png'
import sam1 from '../assets/images/sam.png';
import sam3 from '../assets/images/sam3.jpeg';
import sam4 from '../assets/images/sam4.jpeg';

const scrollImage = [Image, sam1, sam3, sam4];






function HomePage(){
    
    return(
        <div style={{
            flex:1
        }}>
           
           
            <div> <p style={{
                maxLines:2,
                fontSize:'2em',
                fontWeight:'bold'
            }}>29th November, 2025</p>
             </div>
            <div style={{flex:2,
                height:'60vh',
                backgroundColor:'green'}}>
                    <img src={Image} 
                    style={{
                        width:'100%',
                        height:'100%',

                    }}
                    alt="image"/>
                
            </div>
            <div style={{
                display:'flex',
                flexDirection:'row',
                overflowX:'scroll',
                scrollbarWidth:0,
                scrollBehavior:'smooth',
                width:'100%',
                height:'18vh',
                backgroundColor: "gold"
            }}>
              {scrollImage.map((image, index) => (
  <div
    key={index}
    style={{
      
      height: '140px',
      margin: '5px',
      overflow: 'hidden',
    }}
  >
    <img
      src={image}
      alt={`image-${index}`}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </div>
))}


            </div>
            <div style={{
                flex:1
            }}><p style={{fontSize:'2.5em',
                fontFamily:'cursive'
            }}>Oluwaseun<br/> <b style={{
                fontSize:40, fontWeight:'bold'
            }}>&</b> <br/>Samuel<br/></p></div>
             <p><b>venue:</b> Christ Apostolic Church Oke-Isegun District Headquarter<br/>1, Unity Avenue off Ajibola Crescent Alapere, Ketu, Lagos.</p>
           <p><b>Time:</b> 9:00am.</p>
            <p><b>Engagement Time:</b> 11:30am.</p>
           <p><b>Engagement venue:</b></p>
        
        </div>
    )
}

export default HomePage;