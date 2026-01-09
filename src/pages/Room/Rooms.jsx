import React, { useState } from "react";
import { useRoom } from "../../components/RoomProvider/roomprovider";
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
} from "@mui/material";
import { IoMdAdd } from "react-icons/io";
import Searchbar from "../../components/searchbar/Searchbar";
import Page from "../../components/Page";
import RegisterRoomDialog from "../../components/RegisterRoomDialog";

const Rooms = () => {
  const { rooms } = useRoom();

  const renderTime = (date) => {
    const obj = new Date(date);
    return obj.toLocaleString();
  };

   const [query, setQuery] = useState("");
    const { searchRooms } = useRoom();
  
    const handleSearch = (value) => {
      setQuery(value);
    };
  
    const data = searchRooms(query);

  return (
    <Page>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Rooms</h3>
        <RegisterRoomDialog />
      </div>
      <Searchbar onSearch={handleSearch} />

      <TableContainer
  className="roomTable"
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

      "& a": {
        textDecoration: "none",
        color: "#1976d2",
        fontWeight: 600,
      },

      "& a:hover": {
        textDecoration: "underline",
      },
    }}
    aria-label="simple table"
  >
    <TableHead>
      <TableRow>
        <TableCell className="headCell">Room No</TableCell>
        <TableCell className="headCell" align="right">
          Type
        </TableCell>
        <TableCell className="headCell" align="right">
          Cost (per day)
        </TableCell>
        <TableCell className="headCell" align="right">
          Status
        </TableCell>
        <TableCell className="headCell" align="right">
          Description
        </TableCell>
        <TableCell className="headCell" align="right">
          Created at
        </TableCell>
      </TableRow>
    </TableHead>

    <TableBody>
      {data.map((row) => (
        <TableRow
          key={row.id}
          sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
        >
          <TableCell component="th" scope="row">
            <Link to={`/rooms/${row.id}`}>{row.roomNo}</Link>
          </TableCell>
          <TableCell align="right">{row.type}</TableCell>
          <TableCell align="right">{row.cost}</TableCell>
          <TableCell align="right">{row.status}</TableCell>
          <TableCell align="right">{row.desc}</TableCell>
          <TableCell align="right">{renderTime(row.date)}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </MTable>
</TableContainer>


      {/* <TableContainer className="roomTable">
        <MTable sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell className="headCell">Room No</TableCell>
              <TableCell className="headCell" align="right">
                Type
              </TableCell>
              <TableCell className="headCell" align="right">
                Cost(per day)
              </TableCell>
              <TableCell className="headCell" align="right">
                Status
              </TableCell>
              <TableCell className="headCell" align="right">
                description
              </TableCell>
              <TableCell className="headCell" align="right">
                Created at
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row) => (
              <TableRow
                key={row.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Link to={`/rooms/${row.id}`}>{row.roomNo}</Link>
                </TableCell>
                <TableCell align="right">{row.type}</TableCell>
                <TableCell align="right">{row.cost}</TableCell>
                <TableCell align="right">{row.status}</TableCell>
                <TableCell align="right">{row.desc}</TableCell>
                <TableCell align="right">{renderTime(row.date)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </MTable>
      </TableContainer> */}

    </Page>
  );
};

export default Rooms;
