import React, { useState } from "react";
import Menu from "./Menu";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import Button from "./Button";

const Navbar = () => {
  const [isOpen, setisOpen] = useState(false);
  const navLinks = ["Home", "About Us", "Contact"];
  const mobileLinkStyle = "py-3 font-medium border-b border-stone-500";
  const DesktopLinkStyle =
    "px-5 bg-black rounded py-2 text-white font-medium text-sm";

  return (
    <div className="max-w-310 mx-auto flex justify-between items-center p-6">
      <h1 className="font-bold text-4xl">NEXORA.</h1>

      <ul className="hidden md:flex items-center justify-between gap-5 text-[15px] ">
        {navLinks.map((link) => (
          <li key={link}>{link}</li>
        ))}
        <Button btnText="Sign In" />
        <Button btnText="Start Free Trial" />
      </ul>

      <button
        className={`md:hidden text-xl`}
        onClick={() => setisOpen(!isOpen)}
      >
        {isOpen ? <HiX /> : <HiMenuAlt3 />}
      </button>

      <ul
        className={`md:hidden fixed bg-[#C5B29F] min-w-60 w-[50%]  top-0 bottom-0 py-10 pl-10 text-[15px] transition-transform duration-300 left-0 ${isOpen ? "translat-x-0" : "-translate-x-full"}`}
      >
        {navLinks.map((link) => (
          <li key={link} className="py-3 font-medium border-b border-stone-500">
            {link}
          </li>
        ))}

        <li className={mobileLinkStyle}>Sign In</li>
        <li className={mobileLinkStyle}>Start Free Trial</li>
      </ul>
    </div>
  );
};
export default Navbar;
