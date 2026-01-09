import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const getPatientFromStore = () => {
    const item = localStorage.getItem("patients");
    if (item) {
      return JSON.parse(item);
    }
    return [];
  };

  const [patients, setPatients] = useState(getPatientFromStore());

  const updatePatientStore = (value) => {
    localStorage.setItem("patients", JSON.stringify(value));
  };

  const updatePatientData = (patients) => {
    setPatients(patients);
    updatePatientStore(patients);
  };

  const searchPatients = (query) => {
  if (!query) return patients;

  return patients.filter((patient) =>
    patient.name.toLowerCase().includes(query.toLowerCase())
  );
};


  const getPatient = (id) =>
    patients.find((patient) => patient.id === parseInt(id));

  const deletePatient = (id) => {
    updatePatientData(patients.filter((patient) => patient.id !== id));
  };

  const addPatient = (data) => {
    const newPatient = {
      ...data,
      id: new Date().getTime(),
      date: new Date().getTime(),
    };
    updatePatientData([...patients, newPatient]);
  };

  const updatePatient = (id, data) => {
    const patient = getPatient(id);
    if (patient) {
      const updatedPatient = { ...patient };
      updatedPatient.name = data.name || patient.name;
      updatedPatient.age = data.age || patient.age;
      updatedPatient.address = data.address || patient.address;

      const updatedPatients = patients.map((p) => {
        if (p.id == id) {
          return updatedPatient;
        }
        return p;
      });
      updatePatientData(updatedPatients);
    }
  };
  const getPatients = () => patients;

  const totalPatients = patients.length || 0;

  return (
    <PatientContext.Provider
      value={{
        searchPatients,
        getPatient,
        getPatients,
        addPatient,
        updatePatient,
        deletePatient,
        totalPatients,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};

export const usePatients = () => useContext(PatientContext);

////////////////////////////////////////////////////////////////////////////////
