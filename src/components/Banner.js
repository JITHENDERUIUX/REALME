import React from "react";
import "./style.css"


export default function  Banner()
{
    return(
<>
         
         <div className="background">
            <img className="bg" src={require("../images/bg1.jpg")}/>
            <div className="banner-text">
                <div> realme 12 Pro 5G</div>
                <h5>*Benefits upto ₹7,574</h5>
                <p>Telephoto Portrait camera</p>
                <p>From <span>₹23,999* | ₹2,500/month*</span></p>
                <div className="button">
                    <h2>Pre-Book Now</h2>
                    <h3>Learn More</h3>

                </div>
                
                    <img className="image" src={require("../images/2.jpg")}/>
                  

                
            </div>
         </div>
         <div className="ab1">

         <div className="ab">
            <img src={require("../images/4.png")}/>
            <p>Daily Lottery</p>
         </div>

         <div className="ab">
            <img src={require("../images/5.png")}/>
            <p>Flash Sale</p>
         </div>

         <div className="ab">
            <img src={require("../images/6.png")}/>
            <p>Coupon Zone </p>
         </div>

         <div className="ab">
            <img src={require("../images/7.png")}/>
            <p> realme VIP</p>
         </div>

         <div className="ab">
            <img src={require("../images/8.png")}/>
            <p>₹10,000 </p>
         </div>

         <div className="ab">
            <img src={require("../images/9.png")}/>
            <p>₹10,000-₹15,000 </p>
         </div>

         <div className="ab">
            <img src={require("../images/10.png")}/>
            <p>₹15,000 </p>
         </div>

         <div className="ab">
            <img src={require("../images/11.png")}/>
            <p>Audio</p>
         </div>
         </div>


</>

    )
}