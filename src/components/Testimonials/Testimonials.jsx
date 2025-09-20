import React, { useRef } from "react";
import "./Testimonials.css";
import next_icon from "../../assests/next-icon.png";
import back_icon from "../../assests/back-icon.png";
import user_1 from "../../assests/user-1.png";
import user_2 from "../../assests/user-2.png";
import user_3 from "../../assests/user-3.png";
import user_4 from "../../assests/user-4.png";

const Testimonials = () => {
  const slider = useRef();
  let tx = 0;
  const moveForward = () => {
    if (tx > -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };
  const moveBackward = () => {
    if (tx < 0) {
      tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  return (
    <div className="testimonials">
      <img src={next_icon} alt="" className="next-btn" onClick={moveForward} />
      <img src={back_icon} alt="" className="back-btn" onClick={moveBackward} />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" className="user" />
                <div>
                  <h3>Hope Marina</h3>
                  <span>Google ,USA</span>
                </div>
              </div>
              <p>
                Pursuing a career in Data Science at Oxford University offers
                top-tier training in a dynamic field. Oxford's programs blend
                rigorous academics with real-world applications, providing
                students with the skills to excel in data-driven roles. With
                access to leading experts and cutting-edge resources, Oxford is
                an ideal environment for aspiring data scientists.
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" className="user" />
                <div>
                  <h3>William Blake </h3>
                  <span>Google ,USA</span>
                </div>
              </div>
              <p>
                Pursuing a career in Data Science at Oxford University offers
                top-tier training in a dynamic field. Oxford's programs blend
                rigorous academics with real-world applications, providing
                students with the skills to excel in data-driven roles. With
                access to leading experts and cutting-edge resources, Oxford is
                an ideal environment for aspiring data scientists.
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="" className="user" />
                <div>
                  <h3>Rosline adams</h3>
                  <span>Meta ,USA</span>
                </div>
              </div>
              <p>
                Pursuing a career in Data Science at Oxford University offers
                top-tier training in a dynamic field. Oxford's programs blend
                rigorous academics with real-world applications, providing
                students with the skills to excel in data-driven roles. With
                access to leading experts and cutting-edge resources, Oxford is
                an ideal environment for aspiring data scientists.
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" className="user" />
                <div>
                  <h3>Mike blake</h3>
                  <span>Microsoft ,USA</span>
                </div>
              </div>
              <p>
                Pursuing a career in Data Science at Oxford University offers
                top-tier training in a dynamic field. Oxford's programs blend
                rigorous academics with real-world applications, providing
                students with the skills to excel in data-driven roles. With
                access to leading experts and cutting-edge resources, Oxford is
                an ideal environment for aspiring data scientists.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
