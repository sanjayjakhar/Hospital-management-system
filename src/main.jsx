import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { PatientProvider } from "./PatientProvider/PatientProvider.jsx";
import { AdmitProvider } from "./components/AdmitProvider/Admitproviedr.jsx";
import { AddRoomProvider } from "./components/RoomProvider/roomprovider.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <BrowserRouter>
    <PatientProvider>
      <AddRoomProvider>
        <AdmitProvider>
          <App />
        </AdmitProvider>
      </AddRoomProvider>
    </PatientProvider>
  </BrowserRouter>
  // </StrictMode>
);
