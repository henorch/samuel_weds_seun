import Image from '../assets/images/couple2.jpeg'


function AboutUs(){
    return(
        <div>
             <div> <p style={{
                maxLines:2,
                fontSize:'2em',
                fontWeight:'bold'
            }}>29th November, 2025</p></div>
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
            <div>
                <h1>ABOUT US</h1>
            <p>With God in our heart, we apppreciate the mighty of God, for his unwavery, undeniable and unspeakable love upon us</p>
            <p>from when we are child and nobody, through the growing of our life, He in his infinity mercy guided and protected us, He gave us love beyound measures</p>
            <p>He order our steps to our finding each other and coming together to become one</p>
            <p>We pray that he equally guide our step through this journey and eternal as we love and cherish each other through the path</p>
            <p>For He that have started the good work will bring it to completion until the coming of our Lord Jesus </p>
        </div>
        </div>
    )
}

export default AboutUs;