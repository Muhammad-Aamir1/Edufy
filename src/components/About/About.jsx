import React from "react";

import "./About.css";
import about_img from "../../assests/about.png";
import play_icon from "../../assests/play-icon.png";

const About = ({ setPlay }) => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
        <img
          src={play_icon}
          alt=""
          className="play-icon"
          onClick={() => setPlay(true)}
        />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>
          The University of Oxford, located in Oxford, England, is one of the
          world's oldest and most prestigious universities, with a history
          dating back to the 12th century. Renowned for its rigorous academic
          programs and distinguished faculty, Oxford is comprised of 38
          autonomous colleges and offers a wide range of undergraduate and
          graduate degrees across various disciplines. The university has
          produced numerous influential figures, including Nobel laureates,
          prime ministers, and notable scholars. Oxford's iconic architecture,
          rich traditions, and vibrant intellectual community make it a global
          center of learning and research.
        </p>
      </div>
    </div>
  );
};

export default About;
