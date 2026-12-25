import React from "react";
import Button from "./Button";

const Analytics = () => {
  return (
    <div className="text-black bg-white">
      <img src="src\assets\analytics.webp" alt="" />
      <div>
        <h2>Your Business, At a Glance</h2>
        <h1>Manage All Your Business Data in One Place</h1>
        <p>
          {" "}
          Bring your business metrics together in one powerful dashboard.
          Monitor revenue, track customer activity, measure performance, and
          uncover meaningful trends without switching between multiple tools.
        </p>
      </div>
      <Button btnText={"View Platform"} />
    </div>
  );
};

export default Analytics;
