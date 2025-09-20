import React from "react";
import "./contact.css";
import msg_icon from "../../assests/msg-icon.png";
import mail_icon from "../../assests/mail-icon.png";
import phone_icon from "../../assests/phone-icon.png";
import location_icon from "../../assests/location-icon.png";
import white_arrow from "../../assests/white-arrow.png";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "dcbdf9d7-4ce1-44d7-a4f1-bab739d2b4d9");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Send Us a Messge <img src={msg_icon} alt="" />
        </h3>
        <p>
          Have questions or need assistance? We're here to help! Reach out to us
          through our contact form, email, or phone. Whether you're a student,
          parent, or educator, our support team is ready to provide the
          information and guidance you need. We look forward to connecting with
          you!
        </p>
        <ul>
          <li>
            {" "}
            <img src={mail_icon} alt="" />
            Contact@SuperDev.in
          </li>
          <li>
            <img src={phone_icon} alt="" />
            +92-3253-4232
          </li>
          <li>
            {" "}
            <img src={location_icon} alt="" />
            77 , wallstreet near oxford street
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            required
          />
          <label> Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Your Phone Number"
            required
          />{" "}
          <label> Write Your Message Here</label>
          <textarea
            name="message"
            id="message"
            rows="6"
            placeholder="Enter Your Message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit Now <img src={white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
