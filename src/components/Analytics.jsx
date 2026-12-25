import React from "react";
import Button from "./Button";

const Analytics = () => {
  return (
    <div className="items-center justify-center flex-row gap-10 bg-black text-white p-10">
      <img
        className="rounded w-[50%] md:w-[50%]"
        src="src\assets\analytics.jpg"
        alt=""
      />
      <div>
        <h2>Your Business, At a Glance</h2>
        <h1>Manage All Your Business Data in One Place</h1>
        <p>
          Bring your business metrics together in one powerful dashboard.
          Monitor revenue, track customer activity, measure performance, and
          uncover meaningful trends without switching between multiple tools.
        </p>{" "}
        <Button className="mx-auto" btnText={"View Platform"} />
      </div>
    </div>
  );
};

export default Analytics;
