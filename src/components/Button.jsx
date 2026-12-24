import React from "react";

const Button = ({btnText}) => {
  return (
    <button className="py-2 px-8 font-medium bg-black text-white rounded text-sm hover:text-[#C5B29F] hover:bg-gray-800">
      {btnText}
    </button>
  );
};

export default Button;
