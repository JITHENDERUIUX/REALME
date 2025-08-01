import React from "react";
import "./style.css"


export default function Best()
{
    return(
<>

<img className="best" src={require("../images/bes.jpg")} width={1230}/>

<div className="seller">

<div>
    <img src={require("../images/b1.webp")} width={574} />
    <div className="realme">
        <p>Upto ₹4,000 Off</p>
        <h2>realme 11 5G</h2>
        <h5>Double Ace,Double</h5>

        <h6>From <span>₹16,999 <h>₹18,999</h></span></h6>



    </div>
</div>
<div>
    <div className="sell">
        <img src={require("../images/b2.webp")} width={550} />
        <div className="realme">
        <p>Upto ₹4,000 Off</p>
        <h2>realme 11 5G</h2>
        <h5>Double Ace,Double</h5>

        <h6>From <span>₹16,999 <h>₹18,999</h></span></h6>



    </div>

    </div>
    <div className="sell">
        <img src={require("../images/b3.webp")} width={550}/>
        <div className="realme">
        <p>Upto ₹4,000 Off</p>
        <h2>realme 11 5G</h2>
        <h5>Double Ace,Double</h5>

        <h6>From <span>₹16,999 <h>₹18,999</h></span></h6>



    </div>

    </div>
</div>



</div>











</>




    )
}