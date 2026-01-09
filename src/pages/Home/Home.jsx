import { Link } from "react-router-dom";
import { usePatients } from "../../PatientProvider/PatientProvider";
import { useAdmit } from "../../components/AdmitProvider/Admitproviedr";
import { useRoom } from "../../components/RoomProvider/roomprovider";

const Home = () => {
  const { totalPatients } = usePatients();
  const { admittedPatients, dischargedPatients, getTotalCost } = useAdmit();
  const { totalRooms } = useRoom();

  const totalAmount = getTotalCost();
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617, #0f172a)",
        padding: "60px 20px",
        fontFamily: "Inter, sans-serif",
        color: "#e5e7eb",
      }}
    >
      {/* ================= HEADER ================= */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <h1 style={{ fontSize: "42px", fontWeight: "900" }}>
          🏥 Patient Management System
        </h1>
        <p style={{ opacity: 0.7 }}>
          Smart. Secure. Simple healthcare management
        </p>
      </div>

      {/* ================= PATIENT / ROOM SECTION ================= */}
      <section style={{ maxWidth: "1300px", margin: "0 auto 80px" }}>
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "800",
            marginBottom: "30px",
          }}
        >
          📊 Hospital Overview
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "30px",
          }}
        >
          <DashboardCard
            title="Registered Patients"
            count={totalPatients}
            icon="🧾"
            gradient="linear-gradient(135deg, #6366f1, #22d3ee)"
            link="/patients"
            linkText="View Patients"
          />

          <DashboardCard
            title="Admitted Patients"
            count={admittedPatients}
            icon="🛏️"
            gradient="linear-gradient(135deg, #22c55e, #4ade80)"
            link="/admissions"
            linkText="View Admissions"
          />

          <DashboardCard
            title="Discharged Patients"
            count={dischargedPatients}
            icon="✅"
            gradient="linear-gradient(135deg, #ec4899, #f472b6)"
            link="/admissions"
            linkText="View Discharged"
          />

          <DashboardCard
            title="Total Rooms"
            count={totalRooms}
            icon="🏨"
            gradient="linear-gradient(135deg, #f97316, #facc15)"
            link="/rooms"
            linkText="View Rooms"
          />
        </div>
      </section>

      {/* ================= AMOUNT / FINANCE SECTION ================= */}
      <section
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "50px 40px",
          borderRadius: "28px",
          background:
            "linear-gradient(135deg, rgba(20,184,166,0.15), rgba(34,197,94,0.1))",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "800",
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          💰 Financial Overview
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "30px",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <DashboardCard
            title="Total Amount Collected"
            count={`₹ ${totalAmount.toLocaleString("en-IN")}`}
            icon="💰"
            gradient="linear-gradient(135deg, #14b8a6, #22c55e)"
            link="/billing"
            linkText="View Billing"
          />
        </div>
      </section>
    </div>
  );
};

/* ================= REUSABLE CARD ================= */
const DashboardCard = ({ title, count, icon, gradient, link, linkText }) => (
  <div
    style={{
      position: "relative",
      padding: "28px",
      borderRadius: "22px",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
      overflow: "hidden",
    }}
  >
    {/* Glow */}
    <div
      style={{
        position: "absolute",
        inset: "-40%",
        background: gradient,
        opacity: 0.15,
      }}
    />

    <div style={{ position: "relative" }}>
      <div style={{ fontSize: "42px" }}>{icon}</div>

      <div style={{ fontSize: "15px", opacity: 0.7, marginTop: "12px" }}>
        {title}
      </div>

      <div
        style={{
          fontSize: "34px",
          fontWeight: "800",
          margin: "10px 0 20px",
        }}
      >
        {count}
      </div>

      <Link
        to={link}
        style={{
          display: "inline-block",
          padding: "10px 18px",
          borderRadius: "999px",
          background: gradient,
          color: "#020617",
          fontWeight: "700",
          fontSize: "14px",
          textDecoration: "none",
        }}
      >
        {linkText} →
      </Link>
    </div>
  </div>
);

export default Home;
