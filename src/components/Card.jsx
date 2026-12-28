import React from "react";
import Button from "./Button";

const Cards = (type, pricing, description, ) => {
  return (
    <div className="h-screen bg-white flex justify-center items-center">
      <div className="py-5 px-5 shadow-xl flex flex-col items-center justify-center rounded-md">
        <img className="w-20 -mt-15" src="src\assets\person.svg" alt="" />
        <h1 className="text-3xl my-3 font-bold">Starter</h1>
        <p className="text-xl font-bold">
          $19 <span className="align-sub text-xs">/ month</span>{" "}
        </p>
        <p className="max-w-60 leading-4.5 text-gray-500 text-center my-3">
          For individuals and small businesses getting started with analytics.
        </p>
        <div className="mb-5">
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            10 GB Storage
          </p>
          <p className="text-center border-b  border-b-gray-500  py-2 ">
            5 Analytics Reports
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Basic Performance Dashboard
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Email Support
          </p>
        </div>
        <Button btnText={"Start Starter Plan"} />
      </div>
    </div>
  );
};

export default Cards;
