import { createContext, useContext, useEffect, useState } from "react";
import { useRoom } from "../RoomProvider/roomprovider";
import { usePatients } from "../../PatientProvider/PatientProvider";

const AdmitContext = createContext();

export const AdmitProvider = ({ children }) => {
  const [admittedList, setAdmittedList] = useState([]);
  const { getRoom } = useRoom();
  const { getPatient } = usePatients();

  const updateAdmitStore = (value) => {
    localStorage.setItem("admittedPatients", JSON.stringify(value));
  };

  const getAdmitFromStore = () => {
    const item = localStorage.getItem("admittedPatients");
    if (item) {
      return JSON.parse(item);
    }
    return [];
  };

  const getAdmit = (id) =>
    admittedList.find((admit) => admit.id === parseInt(id));

  const updateAdmissionsData = (data) => {
    setAdmittedList(data);
    updateAdmitStore(data);
  };
  const admitPatient = (data) => {
    const newData = {
      ...data,
      status: "ADMITTED",
      id: new Date().getTime(),
      date: new Date().getTime(),
    };

    const updatedList = [...admittedList, newData];
    updateAdmissionsData(updatedList);
  };

  useEffect(() => {
    const data = getAdmitFromStore();
    setAdmittedList(data);
  }, []);

  const admittedPatients = admittedList.filter(
    (p) => p.status === "ADMITTED"
  ).length;

  const dischargedPatients = admittedList.filter(
    (p) => p.status === "DISCHARGED"
  ).length;

  const discharge = (id) => {
    const p = getAdmit(id);
    const room = getRoom(p.roomId);
    if (p) {
      const updatedData = { ...p };
      updatedData.status = "DISCHARGED";
      updatedData.dischargedAt = new Date().getTime();
      const tm = 1000 * 60 * 60 * 24;
      updatedData.totalCost =
        ((updatedData.dischargedAt - updatedData.date) / tm) * room.cost;

      const newList = admittedList.map((item) => {
        if (item.id === id) {
          return updatedData;
        }
        return item;
      });
      updateAdmissionsData(newList);
    }
  };

 const searchAllAdmitted = (query) => {
  if (!query) return admittedList;

  const q = query.toLowerCase();

  return admittedList.filter((admit) => {
    const patient = getPatient(admit.patientId);
    const room = getRoom(admit.roomId);

    return (
      patient?.name?.toLowerCase().includes(q) ||   // patient name
      room?.roomNo?.toString().includes(q) ||       // room number
      admit.status?.toLowerCase().includes(q)       // status
    );
  });
};


  const getTotalCost = () => {
    const data = admittedList
      .filter((item) => item.status === "DISCHARGED")
      .map((i) => i.totalCost);
    let totalCost = 0;
    data.forEach((i) => {
      totalCost = totalCost + i;
    });

    return totalCost;
  };

  return (
    <AdmitContext.Provider
      value={{
        admittedList,
        admitPatient,
        getAdmit,
        admittedPatients,
        dischargedPatients,
        discharge,
        getTotalCost,
        searchAllAdmitted,
      }}
    >
      {children}
    </AdmitContext.Provider>
  );
};
export const useAdmit = () => useContext(AdmitContext);
