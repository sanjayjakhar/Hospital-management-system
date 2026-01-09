import Searchbar from "./components/searchbar/searchbar";
import Login from "./pages/Login/Login";
import RegisterPatient from "./pages/Register/Registerpatient";
import Patients from "./pages/Patients/Patients";

import { Routes, Route, Navigate } from "react-router";
import Rooms from "./pages/Room/Rooms";
import RegisterRoom from "./pages/Room/RegisterRoom";
import Admit from "./pages/Room/Admit";
import AdmitedList from "./pages/Room/Admissions";
import PatientDetail from "./pages/Patients/PatientDetail";
import RoomDetail from "./pages/Room/RoomDetail";
import AdmitDetails from "./pages/Room/AdmitDetails";
import Admited from "./pages/Room/Admissions";
import Home from "./pages/Home/Home";

import { PatientProvider } from "./PatientProvider/PatientProvider";


window.isLoggedin = true;

const Authenticate = ({ children }) => {
  if (window.isLoggedin) {
    return children;
  }
  return <Navigate to="/login" />;
};

function App() {
  return (
    <PatientProvider>
    <Routes>
      <Route
        path="/"
        element={
          <Authenticate>
            <Home />
          </Authenticate>
        }
      />
      <Route path="/login" Component={Login} />

      <Route
        path="/patients"
        element={
          <Authenticate>
            <Patients />
          </Authenticate>
        }
      />
      <Route
        path="patients/:id"
        element={
          <Authenticate>
            <PatientDetail />
          </Authenticate>
        }
      />

      <Route
        path="rooms/:id"
        element={
          <Authenticate>
            <RoomDetail />
          </Authenticate>
        }
      />

      <Route
        path="admissions/:id"
        element={
          <Authenticate>
            <AdmitDetails />
          </Authenticate>
        }
      />

      <Route
        path="/admissions"
        element={
          <Authenticate>
            <Admited />
          </Authenticate>
        }
      />

      <Route
        path="/rooms"
        element={
          <Authenticate>
            <Rooms />
          </Authenticate>
        }
      />

      <Route
        path="/room"
        element={
          <Authenticate>
            <RegisterRoom />
          </Authenticate>
        }
      />
    </Routes>
    </PatientProvider>
  );
}

export default App;
