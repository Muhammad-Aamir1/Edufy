import React from "react";
import "./VideoPlayer.css";
import campus from "../../assests/campus.mp4";
const VideoPlayer = ({ play, setPlay }) => {
  return (
    <div
      className={play ? "video-player " : "hide video-player"}
      onClick={() => setPlay(false)}
    >
      <video src={campus} autoPlay muted controls></video>
    </div>
  );
};

export default VideoPlayer;
