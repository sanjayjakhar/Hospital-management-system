import { createContext, useContext, useEffect, useState } from "react";

const AddRoomContext = createContext();

//room type
// {
//   roomNo,
//       type,
//       status,
//       cost,
//desc
// id,
// date
// }

export const AddRoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);

  const updateRoomStore = (value) => {
    localStorage.setItem("rooms", JSON.stringify(value));
  };

  const getRoomFromStore = () => {
    const item = localStorage.getItem("rooms");
    if (item) {
      return JSON.parse(item);
    }
    return [];
  };

  const getRoom = (id) => rooms.find((room) => room.id === parseInt(id));

  const addRoom = (data) => {
    const newData = {
      ...data,
      status: "FREE",
      id: new Date().getTime(),
      date: new Date().getTime(),
    };

    const updatedList = [...rooms, newData];
    setRooms(updatedList);
    updateRoomStore(updatedList);
  };

  const searchRooms = (query) => {
    if (!query) return rooms;

    return rooms.filter(
      (room) =>
        String(room.roomNo).includes(query) ||
        room.type?.toLowerCase().includes(query.toLowerCase())||
        room.status?.toLowerCase().includes(query.toLowerCase()) 
    );
  };

  useEffect(() => {
    const data = getRoomFromStore();
    setRooms(data);
  }, []);

  const totalRooms = rooms.length;

  return (
    <AddRoomContext.Provider value={{ rooms, totalRooms, addRoom, getRoom , searchRooms}}>
      {children}
    </AddRoomContext.Provider>
  );
};

export const useRoom = () => useContext(AddRoomContext);
