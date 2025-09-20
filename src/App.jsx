//  import React from 'react'

import { useState } from "react";
import About from "./components/About/About";
import Campus from "./components/Campus/Campus";
import Contact from "./components/Contact/Contact";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Programs from "./components/Programs/Programs";
import Testimonials from "./components/Testimonials/Testimonials";
import Title from "./components/Title/Title";
import Footer from "./components/Footer/Footer";
import VideoPlayer from "./components/VideoPlayer/VideoPlayer";

const App = () => {
  const [play ,setPlay] = useState(false)
  return (
    <>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subTitle="Our Programs" Title="What We Offer" />
        <Programs />
        <About setPlay={setPlay} />
        <Title subTitle="Gallery" Title="Campus Photos" />
        <Campus />
        <Title subTitle="testimonials" Title="What Student Says" />
        <Testimonials />
        <Title subTitle="Contact US" Title="Get In Touch" />
        <Contact />
        <Footer />
      </div>
      <VideoPlayer play={play} setPlay={setPlay}/>
    </>
  );
};

export default App;
