import { useParams } from "react-router-dom";
import { usePatients } from "../../PatientProvider/PatientProvider";
import Page from "../../components/Page";
import Header from "../header/Header";

const PatientDetail = () => {
  const { id } = useParams();
  const { getPatient } = usePatients();
  const p = getPatient(id);
  // console.log("wwww", p);
  return (
    <Page>
      <div
        style={{
          maxWidth: "420px",
          margin: "40px auto",
          padding: "24px",
          borderRadius: "20px",
          background: "linear-gradient(145deg, #0f172a, #1e293b)",
          boxShadow:
            "0 20px 40px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.08)",
          color: "#e5e7eb",
          fontFamily: "Inter, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            inset: "-40%",
            background:
              "radial-gradient(circle at top right, rgba(99,102,241,0.35), transparent 60%)",
          }}
        />

        {/* Content */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <div style={{ fontSize: "20px", fontWeight: "700" }}>
              🩺 Patient Card
            </div>

            <div
              style={{
                padding: "4px 12px",
                borderRadius: "999px",
                background: "linear-gradient(90deg, #6366f1, #22d3ee)",
                fontSize: "12px",
                fontWeight: "600",
                color: "#020617",
              }}
            >
              ACTIVE
            </div>
          </div>

          {[
            ["ID", p.id],
            ["Name", p.name],
            ["Age", p.age],
            ["Address", p.address],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span style={{ opacity: 0.7 }}>{label}</span>
              <span style={{ fontWeight: "500" }}>{value}</span>
            </div>
          ))}

          <div
            style={{
              marginTop: "18px",
              textAlign: "center",
              fontSize: "13px",
              opacity: 0.7,
            }}
          >
            Registered on
            <br />
            {new Date(p.date).toLocaleString()}
          </div>
        </div>
      </div>
    </Page>
  );
};

export default PatientDetail;
