import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { useAdmit } from "./AdmitProvider/Admitproviedr";
import { usePatients } from "../PatientProvider/PatientProvider";
import { useRoom } from "./RoomProvider/roomprovider";

const RegisterAdmitDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [patientId, setpatientId] = useState("");
  const [roomId, setRoomId] = useState("");
  const [status, setStatus] = useState("");

  const { admitPatient } = useAdmit();

  const patient = usePatients();
  const p = patient.getPatients();

  const { rooms } = useRoom();

  const closeDialog = () => {
    setIsOpen(false);
  };

  const onHandle = () => {
    if (patientId.length === 0) {
      alert("Enter PatientId");
      return;
    }

    if (roomId.length === 0) {
      alert("enter RoomId");
      return;
    }

    admitPatient({
      patientId,
      roomId,
      status,
    });

    setIsOpen(false);

    // navigate("/admitedlist");
  };

  return (
    <div>
      <Button
        startIcon={<IoMdAdd />}
        onClick={() => setIsOpen(!isOpen)}
        variant="contained"
      >
        Admit a patient
      </Button>
      <Dialog open={isOpen} onClose={closeDialog} disableEscapeKeyDown>
        <DialogTitle>Admit Patient</DialogTitle>
        <DialogContent>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              width: "250px",
              padding: "8px 20px",
            }}
          >
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">
                Patient Name
              </InputLabel>
              <Select
                size="small"
                value={patientId}
                label="name"
                onChange={(e) => setpatientId(e.target.value)}
              >
                {p.map((patient) => (
                  <MenuItem value={patient.id}>{patient.name}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Room No</InputLabel>
              <Select
                size="small"
                value={roomId}
                label="name"
                onChange={(e) => setRoomId(e.target.value)}
              >
                {rooms.map(({ id, roomNo }) => (
                  <MenuItem value={id}>{roomNo}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDialog}>Close</Button>
          <Button variant="contained" onClick={onHandle}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default RegisterAdmitDialog;
