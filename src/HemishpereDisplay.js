import React from "react";
import "./Hemisphere.css";
import northernPic from "./image/NorthernHemisphere.jpg";
import southernpic from "./image/SouthernHemisphere.jpg";

const hemishpereConfig = {
  Northern: {
    text: "It is Northern Hemishpere!",
    picture: northernPic,
  },
  Southern: {
    text: "It is Southern Hemishpere!",
    picture: southernpic,
  },
};

const HemisphereDisplay = ({ latitude }) => {
  const Hemisphere = latitude > 0 ? "Northern" : "Southern";
  const { text, picture } = hemishpereConfig[Hemisphere];

  return (
    <div className={Hemisphere}>
      <div className="ui raised text container segment">
        <div className="image">
          <img src={picture} alt="hemisphere picture" />
        </div>
        <div className="ui teal bottom attached label">
          <h1>{text}</h1>
        </div>
      </div>
    </div>
  );
};

export default HemisphereDisplay;
