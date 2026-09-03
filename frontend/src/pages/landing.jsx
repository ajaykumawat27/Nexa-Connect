import React from "react";
import "../../src/App.css";
import { Link, useNavigate } from "react-router-dom";

export default function LandingPage() {
  const router = useNavigate();

  return (
    <div className="LandingPageContainer">
      <nav>
        <div className="navHeader">
          <h2>
            <span style={{ color: "#A78BFA" }}>NEXA</span> CONNECT
          </h2>
        </div>

        <div className="navList">
          <p>Join as Guest</p>
          <p
            onClick={() => {
              router("/auth");
            }}
          >
            Register
          </p>
          <div role="button">
            <p
              onClick={() => {
                router("/auth");
              }}
            >
              Login
            </p>
          </div>
        </div>
      </nav>

      <div className="landingMainContainer">
        <div>
          <h1>
            <span style={{ color: "#A78BFA" }}>Connect </span>with your Loved
            Ones
          </h1>
          <p>Cover a distance by nexa video call</p>
          <div role="button">
            <Link to={"/auth"}>Get Started</Link>
          </div>
        </div>
        <div>
          <img src="./mobile.png" alt="" />
        </div>
      </div>
    </div>
  );
}
