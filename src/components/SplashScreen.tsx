import React from "react";
import Logo from "../assets/logo.png";

const SplashScreen: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      {/* Replace with your real logo/image */}
      <div className="flex flex-col items-center">
        <img src={Logo} alt="RIT logo" className="w-20 h-20 mb-3" />
        <h1 className="text-2xl font-extrabold text-blue-600 tracking-wide">
          RIT
        </h1>
      </div>
    </div>
  );
};

export default SplashScreen;
