import React from "react";
import images from "./assets/Group 2.svg";
import images2 from "./assets/Group 3.svg";
import images3 from "./assets/Group 4.svg";

export default function App() {
  return (
    <iiv className="cards">
      <div className="card1">
        <img className="img" src={images} alt="" />
        <h1 className="title">SEDANS</h1>
        <p className="description">
          Choose a sedan for its affordability and excellent fuel economy. Ideal
          for cruising in the city or on your next road trip.
        </p>
        <button className="button1">Learn More</button>
      </div>
      <div className="card2">
        <img className="img" src={images2} alt="" />
        <h1 className="title">SUVS</h1>
        <p className="description">
          Take an SUV for its spacious interior, power, and versatility. Perfect
          for your next family vacation and off-road adventures.
        </p>
        <button className="button2">Learn More</button>
      </div>
      <div className="card3">
        <img className="img" src={images3} alt="" />
        <h1 className="title">LUXURY</h1>
        <p className="description">
          Cruise in the best car brands without the bloated prices. Enjoy the
          enhanced comfort of a luxury rental and arrive in style.
        </p>
        <button className="button3">Learn More</button>
      </div>
    </iiv>
  );
}
