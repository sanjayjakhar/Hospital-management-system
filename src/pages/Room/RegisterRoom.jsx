import React, { useState } from "react";
import Input from "../../components/Input/Input";
import TextArea from "../../components/Input/TextArea";
import "./RegisterRoom.css";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";
import { useRoom } from "../../components/RoomProvider/roomprovider";
import Picker from "../../components/Input/Picker";

const RegisterRoom = () => {
  const [roomNo, setRoomNo] = useState("");
  const [type, setType] = useState("");
  const [cost, setCost] = useState("");
  const [desc, setDesc] = useState("");

  const navigate = useNavigate();
  const { addRoom } = useRoom();

  const onHandle = () => {
    if (roomNo.length === 0) {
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

    navigate("/roomlist");
  };

  return (
    <div>
      <div className="registerroom">
        <h3>Allocate Room</h3>

        <Input
          label="Room no"
          value={roomNo}
          name="roomno"
          onChange={setRoomNo}
          placeholder="Enter Room no."
        />
        <Picker
          label="Room type"
          onChange={setType}
          value={type}
          name="type"
          options={[
            { label: "Normal", value: "normal" },
            { label: "Delux", value: "delux" },
          ]}
        />

        <Input
          label="Cost"
          value={cost}
          name="cost"
          onChange={setCost}
          placeholder="Enter per day cost"
        />
        <TextArea
          label="Description"
          value={desc}
          name="desc"
          onChange={setDesc}
          placeholder="Enter room description"
        />

        <Button label="Add" onPress={onHandle} />
      </div>
    </div>
  );
};

export default RegisterRoom;
