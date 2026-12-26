import React from "react";
import Button from "./Button";

const Analytics = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center  gap-10 bg-white  p-10 py-20 overflow-hidden">
      <img
        className="rounded w-[50%] max-w-140 min-w-75 md:w-[50%]"
        src="src\assets\analytics.jpg"
        alt=""
      />
      <div>
        <h2 className="text-xl md:text-xl lg:text-2xl font-bold ">
          Your Business, At a Glance
        </h2>
        <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold py-3">
          Manage All Your Business Data in One Place
        </h1>
        <p className="text-md md:text-lg font-medium py-2 mb-4">
          Bring your business metrics together in one powerful dashboard.
          Monitor revenue, track customer activity, measure performance, and
          uncover meaningful trends without switching between multiple tools.
        </p>{" "}
        <Button btnText={"View Platform"} />
      </div>
    </div>
  );
};

export default Analytics;
