import React from "react";
import Button from "./Button";

const Cards = () => {
  return (
    <div className="py-20 bg-white flex flex-col lg:flex-row gap-15 justify-center items-center">
      <div className="py-5 px-5 shadow-xl flex flex-col items-center justify-center rounded-md  hover:scale-105 transition-transform duration-300 text-sm">
        <img className="w-20 -mt-15" src="src\assets\person.svg" alt="" />
        <h1 className="text-3xl my-3 font-bold">Starter</h1>
        <p className="text-xl font-semibold">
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
      <div className="py-8 px-5 shadow-xl flex flex-col bg-gray-100 items-center justify-center rounded-md  hover:scale-105 transition-transform duration-300 text-sm">
        <img className="w-20 -mt-15" src="src\assets\team.svg" alt="" />
        <h1 className="text-3xl my-3 font-bold">Professional</h1>
        <p className="text-xl font-semibold">
          $49 <span className="align-sub text-xs">/ month</span>{" "}
        </p>
        <p className="max-w-60 leading-4.5 text-gray-500 text-center my-3">
          For growing teams that need deeper business insights.
        </p>
        <div className="mb-5">
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            100 GB Data Storage
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Unlimited Analytics Reports
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Advanced Data Visualization
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Priority Email Support
          </p>
        </div>
        <Button btnText={"Choose Professional"} />
      </div>
      <div className="py-5 px-5 shadow-xl flex flex-col items-center justify-center rounded-md  hover:scale-105 transition-transform duration-300 text-sm">
        <img className="w-20 -mt-15" src="src\assets\enterprise.svg" alt="" />
        <h1 className="text-3xl my-3 font-bold">Enterprise</h1>
        <p className="text-xl font-semibold">Custom pricing</p>
        <p className="max-w-60 leading-4.5 text-gray-500 text-center my-3">
          For established organizations with advanced reporting needs.
        </p>
        <div className="mb-5">
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Custom Data Storage
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Advanced Analytics
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Dedicated Account Support
          </p>
          <p className="text-center border-b  border-b-gray-500 py-2 ">
            Custom Reporting
          </p>
        </div>
        <Button btnText={"Contact Sales"} />
      </div>
    </div>
  );
};

export default Cards;
