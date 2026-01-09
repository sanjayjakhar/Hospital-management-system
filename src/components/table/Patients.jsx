import { Link } from "react-router-dom";
import "./Table.css";
import {
  TableContainer,
  Table as MTable,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";

// import { useState } from "react";
// import { usePatients } from "../../PatientProvider/PatientProvider";

const renderTime = (date) => {
  const obj = new Date(date);
  return obj.toLocaleString();
};


const Table = ({ data }) => {
  return (
    // <TableContainer className="patientTable" component={Paper}>
    //   <MTable aria-label="simple table">
    //     <TableHead>
    //       <TableRow>
    //         <TableCell className="headCell">Name</TableCell>
    //         <TableCell className="headCell" align="right">
    //           Age
    //         </TableCell>
    //         <TableCell className="headCell" align="right">
    //           Address
    //         </TableCell>
    //         <TableCell className="headCell" align="right">
    //           Registered on
    //         </TableCell>
    //       </TableRow>
    //     </TableHead>
    //     <TableBody>
    //       {data.map((row) => (
    //         <TableRow
    //           key={row.id}
    //           sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
    //         >
    //           <TableCell component="th" scope="row">
    //             <Link to={`/patients/${row.id}`}>{row.name}</Link>
    //           </TableCell>
    //           <TableCell align="right">{row.age}</TableCell>
    //           <TableCell align="right">{row.address}</TableCell>
    //           <TableCell align="right">{renderTime(row.date)}</TableCell>
    //         </TableRow>
    //       ))}
    //     </TableBody>
    //   </MTable>
    // </TableContainer>

    <TableContainer
  component={Paper}
  elevation={6}
  sx={{
    borderRadius: "16px",
    overflow: "hidden",
    marginTop: "20px",
  }}
>
  <MTable aria-label="patient table">
    {/* HEADER */}
    <TableHead>
      <TableRow
        sx={{
          background: "linear-gradient(90deg, #1976d2, #42a5f5)",
        }}
      >
        <TableCell
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "14px",
            textTransform: "uppercase",
          }}
        >
          Name
        </TableCell>

        <TableCell
          align="right"
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "14px",
            textTransform: "uppercase",
          }}
        >
          Age
        </TableCell>

        <TableCell
          align="right"
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "14px",
            textTransform: "uppercase",
          }}
        >
          Address
        </TableCell>

        <TableCell
          align="right"
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "14px",
            textTransform: "uppercase",
          }}
        >
          Registered On
        </TableCell>
      </TableRow>
    </TableHead>

    {/* BODY */}
    <TableBody>
      {data.map((row, index) => (
        <TableRow
          key={row.id}
          sx={{
            backgroundColor: index % 2 === 0 ? "#f9fbff" : "#ffffff",
            transition: "all 0.25s ease",
            "&:hover": {
              backgroundColor: "#e3f2fd",
            },
          }}
        >
          <TableCell
            sx={{
              fontWeight: 600,
            }}
          >
            <Link
              to={`/patients/${row.id}`}
              style={{
                textDecoration: "none",
                color: "#1976d2",
              }}
            >
              {row.name}
            </Link>
          </TableCell>

          <TableCell align="right">
            <span
              style={{
                backgroundColor: "#1976d2",
                color: "#fff",
                padding: "4px 10px",
                borderRadius: "12px",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              {row.age}
            </span>
          </TableCell>

          <TableCell
            align="right"
            sx={{
              fontSize: "14px",
              color: "#555",
            }}
          >
            {row.address}
          </TableCell>

          <TableCell
            align="right"
            sx={{
              fontSize: "13px",
              color: "#666",
            }}
          >
            {renderTime(row.date)}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </MTable>
</TableContainer>


  );
};

export default Table;
