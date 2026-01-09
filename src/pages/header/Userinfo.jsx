import React from "react";
import "./userinfo.css";
import { IoIosLogOut } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const Userinfo = () => {
  const navigate = useNavigate();
  const onHandle = () => {
    window.isLoggedin = false;
    navigate("/login");
  };

  return (
    <div className="userinfo">
      <h3 className="userName">Jiyansh Choudhary</h3>
      <div>
        <img
          className="adminimage"
          src="https://www.shutterstock.com/image-vector/young-doctors-white-medical-coats-600nw-2474877757.jpg"
          alt="admin"
        />
      </div>
      <button onClick={onHandle} className="Logout">
        <IoIosLogOut size="18px" />
        Logout
      </button>
    </div>
  );
};

export default Userinfo;
