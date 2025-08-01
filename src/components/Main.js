import React from "react";
import "./style.css"

export default function Main()
{
    return(


        <>
        <div className="high">Recommended Products</div>
     <img   className="bg3" src={require("../images/bg4.webp")}/>

     <div className="component">

        <div className="maran">
        <img src={require("../images/r1.webp")}/>
        <div className="phone">
        
        <p>*Benefits upto ₹8,699丨12-M No Cost EMI</p>
        <h2>realme 12 Pro+ 5G</h2>
        <h5>3X Periscope Portrait Camera</h5>

        <h6> <span>₹29,999 </span></h6>



    

        </div>
        </div>

        <div className="maran">
        <img src={require("../images/r2.webp")}/>

        <div className="phone">
        
        <p>*Benefits upto ₹6,799丨12-M No Cost EMI</p>
        <h2>realme 12 Pro 5G</h2>
        <h5>Telephoto Portrait Camera</h5>

        <h6> <span>₹25,999 </span></h6>



    

        </div>
        </div>



     </div>

     <div className="component">

        <div className="maran">
        <img src={require("../images/r3.webp")}/>
        <div className="phone">
        
        <up>Upto ₹1,000 Off </up>
        <h2>realme 11X 5G</h2>
        <h5>All-rounder 5G Phone</h5>

        <h6> <span>₹14,999 </span></h6>



    

        </div>
        </div>

        <div className="maran">
        <img src={require("../images/r4.webp")}/>

        <div className="phone">
        
        <up>Upto ₹4,000 Off </up>

        <h2>realme 11 5G</h2>
        <h5>108MP and 67W Charging</h5>

        <h6> <span>₹16,999 </span></h6>



    

        </div>
        </div>



     </div>
        
        
        
        
        
        </>
    )
} 
