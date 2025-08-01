import React, { Component } from "react";
import "./style.css"
import "./media.css"
class Navabar extends Component{

    render()
    {
        return(
            <>
            
            <img className="first" src={require("../images/1.jpg")}/>
            <div className="second">
            <div className="div">
                <p>Brand</p>
                <p>|</p>
                <p>App</p>
                <p>|</p>



                <p>Community</p>
                <p>|</p>

                <p>Support</p>
                <p>|</p>

                <p>realme VIP</p>
                <p>|</p>

                <p>realme Exchange</p>
                <p>|</p>

                <p>5G</p>



            </div>
            <div className="div">
                <p>Login</p>
                <p>|</p>
                <p>My Order</p>
                <p>|</p>



                <p>Cart</p>
                </div>
                </div>
                <div className="second">
           <h2>
            realme
              
           </h2>
           <div className="third">
                <p>12 Pro Series 5G</p>
                <p>realme Days</p>
                <p>realme Phone</p>
                <p>narzo Phone</p>



                <p>Audio</p>
                <p>Tablet & Wearable</p>

                <p>Accessories</p>
               



            </div>
            <img className="search" src={require("../images/search.png")}/>
           </div>

            
            
            </>
        )
    }
}
export default Navabar;