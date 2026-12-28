import React from "react";
import Button from "./Button";

const Cards = () => {
  return (
    <div className="h-screen bg-white">
      <div>
        <img className="w-20" src="src\assets\person.svg" alt="" />
        <h1>Starter</h1>
        <p>
          $19 <span>/ month</span>{" "}
        </p>
        <p>
          For individuals and small businesses getting started with analytics.
        </p>
        <div>
          <p>10 GB Storage</p>
          <p>5 Analytics Reports</p>
          <p>Basic Performance Dashboard</p>
          <p>Email Support</p>
        </div>
        <Button btnText={"Start Starter Plan"} />
      </div>
    </div>
  );
};

export default Cards;
