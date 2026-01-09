import React, { useState } from "react";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import "./RegisterRoom.css";
import { useNavigate } from "react-router-dom";
import { useAdmit } from "../../components/AdmitProvider/Admitproviedr";

const Admit = () => {
  const [patientId, setpatientId] = useState("");
  const [roomId, setRoomId] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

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

    navigate("/admitedlist");
  };

  const { admitPatient } = useAdmit();

  return (
    <div>
      <div className="admit">
        <h3>Admit Patient</h3>

        <Input
          label="PatientId"
          value={patientId}
          name="name"
          onChange={setpatientId}
          placeholder="Enter patientId."
        />
        <Input
          label="RoomId"
          value={roomId}
          name="name"
          onChange={setRoomId}
          placeholder="Enter RoomId"
        />
        {/* <Input
          label="Status"
          value={status}
          name="name"
          onChange={setStatus}
          placeholder="Enter Status"
        /> */}

        <Button label="Admit" onPress={onHandle} />
      </div>
    </div>
  );
};

export default Admit;
