import React from "react";
import "./header.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Giraffe from "../../Assets/Lottie/giraffe.json";
import { useLottie } from "lottie-react";

gsap.registerPlugin(ScrollTrigger);

const Header = () => {
  const options = {
    animationData: Giraffe,
    loop: true,
  };

  const { View } = useLottie(options);
  return (
    <div className="header-wrapper">
      <div className="lottie">{View}</div>
      <h1 className="header-title">ASHU</h1>
      <div className="header-links">links</div>
    </div>
  );
};

export default Header;
