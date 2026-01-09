import React, { useState } from "react";
import { useAdmit } from "../../components/AdmitProvider/Admitproviedr";
import { Link } from "react-router-dom";
import "../../components/table/Table.css";

import {
  TableContainer,
  Table as MTable,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { IoMdAdd } from "react-icons/io";
import Searchbar from "../../components/searchbar/Searchbar";
import Page from "../../components/Page";
import RegisterAdmitDialog from "../../components/RegisterAdmitDialog";
import Admit from "./Admit";
import Patients from "../Patients/Patients";
import { usePatients } from "../../PatientProvider/PatientProvider";
import { useRoom } from "../../components/RoomProvider/roomprovider";

const Admited = () => {

  const { admittedList } = useAdmit();

  const renderTime = (date) => {
    if (!date) {
      return "-";
    }
    const obj = new Date(date);
    return obj.toLocaleString();
  };
  9;
  const { getPatient } = usePatients();
  const { getRoom } = useRoom();

  const getRow = (row) => {
    const patient = getPatient(row.patientId);
    const room = getRoom(row.roomId);

    return (
      <TableRow
        key={row.id}
        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
      >
        <TableCell component="th" scope="row">
          <Link to={`/admissions/${row.id}`}>{patient.name}</Link>
        </TableCell>
        <TableCell align="right">{room.roomNo}</TableCell>
        <TableCell align="right">{row.status}</TableCell>
        <TableCell align="right">{row.totalCost}</TableCell>
        <TableCell align="right">{renderTime(row.date)}</TableCell>
        <TableCell align="right">{renderTime(row.dischargedAt)}</TableCell>
      </TableRow>
    );
  };

   const [query, setQuery] = useState("");
      const { searchAllAdmitted } = useAdmit();
    
      const handleSearch = (value) => {
        setQuery(value);
      };
    
      const data = searchAllAdmitted(query);

  return (
    <Page>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Admited Patients</h3>
        <RegisterAdmitDialog />
      </div>
      <Searchbar  onSearch={handleSearch}/>

      <TableContainer
  className="admitTable"
  sx={{
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    marginTop: "20px",
  }}
>
  <MTable
    sx={{
      minWidth: 650,
      "& thead tr": {
        background: "linear-gradient(90deg, #1976d2, #42a5f5)",
      },
      "& thead th": {
        color: "#fff",
        fontWeight: 700,
        fontSize: "14px",
        textTransform: "uppercase",
        borderBottom: "none",
      },
      "& tbody tr": {
        transition: "all 0.25s ease",
      },
      "& tbody tr:nth-of-type(even)": {
        backgroundColor: "#f9fbff",
      },
      "& tbody tr:hover": {
        backgroundColor: "#e3f2fd",
      },
      "& tbody td": {
        fontSize: "14px",
        color: "#444",
        borderBottom: "1px solid #eee",
      },
    }}
    aria-label="simple table"
  >
    <TableHead>
      <TableRow>
        <TableCell className="headCell">Patient</TableCell>
        <TableCell className="headCell" align="right">
          Room No
        </TableCell>
        <TableCell className="headCell" align="right">
          Status
        </TableCell>
        <TableCell className="headCell" align="right">
          Cost
        </TableCell>
        <TableCell className="headCell" align="right">
          Admitted on
        </TableCell>
        <TableCell className="headCell" align="right">
          Dischared on
        </TableCell>
      </TableRow>
    </TableHead>

    <TableBody>{data.map((row) => getRow(row))}</TableBody>
  </MTable>
</TableContainer>



      {/* <TableContainer className="admitTable">
        <MTable sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell className="headCell">Patient</TableCell>
              <TableCell className="headCell" align="right">
                Room No
              </TableCell>
              <TableCell className="headCell" align="right">
                Status
              </TableCell>
              <TableCell className="headCell" align="right">
                Cost
              </TableCell>
              <TableCell className="headCell" align="right">
                Admitted on
              </TableCell>
              <TableCell className="headCell" align="right">
                Dischared on
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>{data.map((row) => getRow(row))}</TableBody>
        </MTable>
      </TableContainer> */}
    </Page>
  );
};

export default Admited;
