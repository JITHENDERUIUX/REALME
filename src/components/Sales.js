import React from "react";
import "./style.css"

export default function Sales()
{
    return(
          
        <>
        
        <div className="sale">

                <div>

                    <div className="super">
                        <h3>Super Pricing Deals</h3>
                        <p>View More^</p>

                    </div>
                    <div className="super1">

                        <div>
                            <img src={require("../images/p1.png")}/>
                            <h4>realme narzo 60 5G</h4>
                             <h5>Cosmic Black 8GB+128GB</h5>
                             <p>₹15,999 <span>₹17,999</span></p>
                        </div>
                        <div>
                            <img src={require("../images/p2.png")}/>
                            <h4>realme narzo 60 5G</h4>
                             <h5>Cosmic Black 8GB+128GB</h5>
                             <p>₹15,999 <span>₹17,999</span></p>
                        </div>
                        <div>
                            <img src={require("../images/p3.png")}/>
                            <h4>realme narzo 60 5G</h4>
                             <h5>Cosmic Black 8GB+128GB</h5>
                             <p>₹15,999 <span>₹17,999</span></p>
                        </div>

                    </div>
                </div>
                <div>

<div className="super">
    <h3>Recommended</h3>
    <p>View More^</p>

</div>
<div className="super1">

    <div>
        <img src={require("../images/p4.png")}/>
        <h4>realme narzo N53</h4>
         
         <p>₹8,999 <span>₹10,999</span></p>
    </div>
    <div>
        <img src={require("../images/p5.png")}/>
        <h4>realme narzo 60x 5G</h4>
         
         <p>₹12,999 <span>₹13,999</span></p>
    </div>
    <div>
        <img src={require("../images/p6.png")}/>
        <h4>realme C51</h4>
        
         <p>₹8,999 <span>₹9,999</span></p>
    </div>

</div>
</div>
        </div>
        
        <div className="high"> Highlighted Events</div>
        <img   className="bg3" src={require("../images/bg2.webp")}/>
        {/* <img id="ja" className="bg3" src={require("../images/bg3.jpg")} style={{display:"none"}}/> */}

        


        
        
        
        
        
        </>

    )
}
// function ji()
// {
//     let jai = document.getElementById("jai");
//     let ja = document.getElementById("ja");

//     jai.style.display="none";
//     ja.style.display="inline";


// }