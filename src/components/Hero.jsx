import React from "react";
import { ReactTyped } from "react-typed";
import Button from "./Button";

const Hero = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center -mt-20">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-center">
        Smarter Business Starts With Data
      </h2>
      <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold py-2 text-center">
        Make Every Data Point Count.
      </h1>
      <div className="text-3xl md:text-5xl lg:text-7xl font-bold text-center">
        <p>
          Powerful analytics for
          <ReactTyped
            className="ml-2"
            strings={["Startups", "SMEs", "Enterprises"]}
            typeSpeed={120}
            backSpeed={60}
          ></ReactTyped>
        </p>
      </div>

      <p className="text-center text-md md:text-lg lg:text-xl font-medium max-w-200 py-2  mb-3">
        Turn business data into insights, uncover growth opportunities, and make
        smarter decisions.
      </p>

      <Button btnText="Explore Nexora" />
    </div>
  );
};

export default Hero;
