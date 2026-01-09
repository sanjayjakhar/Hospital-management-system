import React, { useState } from "react";
// import RegisterPatient from "../Register/Registerpatient";
// import Searchbar from "../../components/searchbar/searchbar";
import Header from "../header/Header";
import Table from "../../components/table/Patients";
import "./Patients.css";
import { IoMdAdd } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { usePatients } from "../../PatientProvider/PatientProvider";
import { Button } from "@mui/material";
import RegisterPatientDialog from "../../components/RegisterPatientDialog";
import RegisterRoomDialog from "../../components/RegisterRoomDialog";
import RegisterAdmitDialog from "../../components/RegisterAdmitDialog";
import Searchbar from "../../components/searchbar/Searchbar";

const Patients = () => {

  // const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const { searchPatients } = usePatients();

  const handleSearch = (value) => {
    setQuery(value);
  };

  const data = searchPatients(query);

  return (
    <div>
      <Header />

      <div className="patientInventory">
        <div className="patientHeader">
          <h3>Patients</h3>
          <div className="buttons">
            <RegisterPatientDialog />
          </div>
        </div>
        <div style={{ marginBottom: "18px" }}>
          <Searchbar onSearch={handleSearch} hideButton />
        </div>
        <Table data={data} />
      </div>
    </div>
  );
};

export default Patients;
