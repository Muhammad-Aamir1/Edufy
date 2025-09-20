// import React from 'react'
import "./Hero.css";
import dark_arrow from '../../assests/dark-arrow.png'

const Hero = () => {
  return (
    <div className="hero container">
      <div className="hero-title">
        <h1>We Ensure better education for a better world </h1>
        <p>
          Our cutting-edge curiculum is designed to empower students with the
          knowledge, skills and experience needed to excel in dynamic feild of
          education
        </p>
        <button className="btn"> Explore More   <img src={dark_arrow} alt="" /></button>
      </div>
    </div>
  );
};

export default Hero;
