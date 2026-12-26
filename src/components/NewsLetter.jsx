import React from "react";
import Button from "./Button";

const NewsLetter = () => {
  return (
    <div className="py-15 p-10">
      <div>
        <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold py-3">
          Want tips and tricks to optimize your flow?
        </h1>
        <p>Sign up to our newsletter and stay up to date.</p>
      </div>

      <div>
        <div>
          <input type="text" placeholder="Enter your email" />
          <Button btnText={"Notify Me"} />
        </div>
        <p>
          We care about your privacy of data, Read our{" "}
          <a href="" className="text-amber-200 underline">
            Privacy Policy.{" "}
          </a>
        </p>
      </div>
    </div>
  );
};

export default NewsLetter;
