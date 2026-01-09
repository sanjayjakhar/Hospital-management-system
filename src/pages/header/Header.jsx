import React from "react";
import "./Header.css";
import "./Userinfo";
import Userinfo from "./Userinfo";
import Button from "../../components/Button/Button";
import Time from "../../components/Time";

const Header = () => {
  const onHandle = () => {
    alert("you logedout");
  };

  return (
    <>
      <div className="maincontainer">
        <div className="headcontainer1">
          <div className="applogo">
            <img
              src="https://t4.ftcdn.net/jpg/08/44/82/55/360_F_844825587_MEoU8odal1uKKTjNOoFa0A4yLyZzJ0gG.jpg"
              alt=""
            />
          </div>
          <div className="time">
            <Time />
          </div>
        </div>
        <div className="headcontainer2">
          <Userinfo />
        </div>
      </div>
    </>
  );
};

export default Header;
