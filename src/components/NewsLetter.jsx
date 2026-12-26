import React from "react";
import Button from "./Button";

const NewsLetter = () => {
  return (
    <div className="py-15 p-10 lg:flex items-center justify-center gap-15">
      <div>
        <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold py-3">
          Want tips and tricks to optimize your flow?
        </h1>
        <p>Sign up to our newsletter and stay up to date.</p>
      </div>

      <div>
        <div className="flex flex-col items-center justify-center md:flex-row  md:flex gap-5 my-3">
          <input
            className="rounded border border-gray-500 placeholder:text-sm placeholder:italic w-full md:flex-1 bg-white p-1 pl-2 my-3 -mb-2 outline-0 md:m-0"
            type="text"
            placeholder="Enter your email"
          />
          <Button btnText={"Notify Me"} />
        </div>
        <p className="my-3">
          We care about your privacy of data, Read our{" "}
          <a href="" className="text-black underline font-medium">
            Privacy Policy.{" "}
          </a>
        </p>
      </div>
    </div>
  );
};

export default NewsLetter;
