import React from "react";
import Menu from "./Menu";

const Navbar = () => {
  return (
    <div className="max-w-310 mx-auto flex justify-between items-center p-6">
      <h1 className="font-bold text-4xl">NEXORA.</h1>

      <ul className="flex items-center justify-between gap-5 text-[15px] ">
        <li>Home</li>
        <li>About Us</li>
        <li>Contact</li>
        <li>My Account</li>
        <li className="px-5 bg-black rounded py-2 text-white font-medium">
          Sign In
        </li>
        <li className="px-5 bg-black rounded py-2 text-white font-medium">
          Start Free Trial
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
