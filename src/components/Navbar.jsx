import React, { useState } from "react";
import Menu from "./Menu";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setisOpen] = useState(false);

  return (
    <div className="max-w-310 mx-auto flex justify-between items-center p-6">
      <h1 className="font-bold text-4xl">NEXORA.</h1>

      <ul className="hidden md:flex items-center justify-between gap-5 text-[15px] ">
        <li>Home</li>
        <li>About Us</li>
        <li>Contact</li>
        <li className="px-5 bg-black rounded py-2 text-white font-medium text-sm">
          Sign In
        </li>
        <li className="px-5 bg-black rounded py-2 text-white font-medium text-sm">
          Start Free Trial
        </li>
      </ul>

      <button className="md:hidden text-xl" onClick={() => setisOpen(!isOpen)}>
        {isOpen ? <HiX /> : <HiMenuAlt3 />}
      </button>

      <ul
        className={
          isOpen
            ? "fixed bg-[#C5B29F] w-100 left-0 top-0 bottom-0 py-10 pl-10 text-[15px] transition-all duration-300"
            : "fixed bg-[#C5B29F] -left-100 w-100 top-0 bottom-0 py-10 px-10 text-[15px] transition-all duration-300"
        }
      >
        <li className="py-3 font-medium border-b border-stone-500">Home</li>
        <li className="py-3 font-medium border-b border-stone-500">About Us</li>
        <li className="py-3 font-medium border-b border-stone-500">Contact</li>
        <li className="py-3 font-medium border-b border-stone-500">Sign In</li>
        <li className="py-3 font-medium border-b border-stone-500">
          Start Free Trial
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
