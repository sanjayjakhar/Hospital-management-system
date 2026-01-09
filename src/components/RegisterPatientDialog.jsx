import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { usePatients } from "../PatientProvider/PatientProvider";

const RegisterPatientDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [userName, setUsername] = useState("");
  const [userAge, setUserage] = useState("");
  const [userAddress, setUseraddress] = useState("");

    const { addPatient } = usePatients();

  const closeDialog = () => {
    setIsOpen(false);
  };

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

    setIsOpen(false)
  
  };

  return (
    <div>
      <Button
        startIcon={<IoMdAdd />}
        onClick={() => setIsOpen(!isOpen)}
        variant="contained"
      >
        Add a patient
      </Button>
      <Dialog open={isOpen} onClose={closeDialog} disableEscapeKeyDown>
        <DialogTitle>Register a patient</DialogTitle>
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
              type="number"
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

export default RegisterPatientDialog;
