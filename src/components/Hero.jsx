import React from "react";
import { ReactTyped } from "react-typed";
import Button from "./Button";

const Hero = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center -mt-20">
      <h2 className="text-xl font-bold">Smarter Business Starts With Data</h2>
      <h1 className="text-4xl font-bold py-2">Make Every Data Point Count.</h1>
      <div className="flex gap-3 text-4xl font-bold">
        <p>Powerful analytics for</p>
        <ReactTyped
          strings={["Startups", "SMEs", "Enterprises"]}
          typeSpeed={120}
          backSpeed={60}
        ></ReactTyped>
      </div>

      <p className="text-center text-md font-medium max-w-200 py-2  mb-3">
        Turn business data into insights, uncover growth opportunities, and make
        smarter decisions.
      </p>

      <Button btnText="Explore Nexora" />
    </div>
  );
};

export default Hero;
