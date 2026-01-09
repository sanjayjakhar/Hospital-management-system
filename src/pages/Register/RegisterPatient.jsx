import React, { useState } from "react";
import Input from "../../components/Input/Input";
import "./RegisterPatient.css";
// import Button from "../../components/Button/Button";
import Header from "../header/Header";
import { useNavigate } from "react-router-dom";
import { usePatients } from "../../PatientProvider/PatientProvider";
import { TextField } from "@mui/material";
import { Button } from "@mui/material";

const RegisterPatient = () => {
  const [userName, setUsername] = useState("");
  const [userAge, setUserage] = useState("");
  const navigate = useNavigate();
  const [userAddress, setUseraddress] = useState("");

  const { addPatient } = usePatients();

  const onHandle = () => {
    if (userName.length === 0) {
      alert("enter your name");
      return;
    }

    if (userAge.length === 0) {
      alert("enter your Age");
      return;
    }

    if (userAddress.length === 0) {
      alert("enter your Address");
      return;
    }
    addPatient({
      name: userName,
      age: userAge,
      address: userAddress,
    });

    navigate("/patients");
  };

  return (
    <div>
      <Header />
      <div className="ragisterpatient">
        <h3>Add a patient </h3>

        <TextField
          size="small"
          id="outlined-basic"
          label="Enter Name"
          variant="outlined"
          value={userName}
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          size="small"
          id="outlined-basic"
          label="Enter Age"
          variant="outlined"
          value={userAge}
          onChange={(e) => setUserage(e.target.value)}
        />

        <TextField
          size="small"
          id="outlined-basic"
          label="Enter Address"
          variant="outlined"
          value={userAddress}
          onChange={(e) => setUseraddress(e.target.value)}
        />

        <Button variant="contained" onClick={onHandle}>
          Add Patient
        </Button>
      </div>
    </div>
  );
};

export default RegisterPatient;
