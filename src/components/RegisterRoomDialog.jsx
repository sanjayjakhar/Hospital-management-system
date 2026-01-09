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
import { useRoom } from "./RoomProvider/roomprovider";
import TextArea from "./Input/TextArea";

const RegisterRoomDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [roomNo, setRoomNo] = useState("");
  const [type, setType] = useState("");
  const [cost, setCost] = useState("");
  const [desc, setDesc] = useState("");

  //   const navigate = useNavigate();
  const { addRoom } = useRoom();

  const closeDialog = () => {
    setIsOpen(false);
  };

  const onHandle = () => {
    if (roomNo.length === 0) {
      alert("Enter Room No.");
      return;
    }

    if (type.length === 0) {
      alert("Enter Room No.");
      return;
    }

    if (cost.length === 0) {
      alert("Enter The Cost of room");
      return;
    }
    if (desc.length === 0) {
      alert("Enter Room Details");
      return;
    }

    addRoom({
      roomNo,
      type,
      cost,
      desc,
    });

    // navigate("/roomlist");
    setIsOpen(false);
  };

  return (
    <div>
      <Button
        startIcon={<IoMdAdd />}
        onClick={() => setIsOpen(!isOpen)}
        variant="contained"
      >
        Add a Room
      </Button>

      <Dialog open={isOpen} onClose={closeDialog} disableEscapeKeyDown>
        <DialogTitle>Register Room</DialogTitle>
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
            <TextField
              size="small"
              id="outlined-basic"
              label="Enter Room No."
              variant="outlined"
              value={roomNo}
              onChange={(e) => setRoomNo(e.target.value)}
            />

            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Room Type</InputLabel>
              <Select
                size="small"
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={type}
                label="Room Type"
                onChange={(e) => setType(e.target.value)}
              >
                <MenuItem value="simple">Simple</MenuItem>
                <MenuItem value="delux">Delux</MenuItem>
              </Select>
            </FormControl>

            <TextField
              size="small"
              id="outlined-basic"
              label="Enter Cost"
              variant="outlined"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
            />

            <TextArea
              size="small"
              id="outlined-basic"
              label="Enter Details"
              variant="outlined"
              value={desc}
              onChange={setDesc}
            />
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

export default RegisterRoomDialog;
