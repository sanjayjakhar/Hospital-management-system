import { useAdmit } from "../../components/AdmitProvider/Admitproviedr";
import { useParams } from "react-router-dom";
import Page from "../../components/Page";
import { Button } from "@mui/material";

const AdmitDetails = () => {
  const { id } = useParams();
  const { getAdmit, discharge } = useAdmit();
  console.log("wwww", id);
  const p = getAdmit(id);

  const handleDischarge = () => {
    discharge(p.id);
  };

  if (!p) {
    return <h3> Admit is not found </h3>;
  }

  return (
    <Page>
      <div
        style={{
          maxWidth: "420px",
          margin: "40px auto",
          padding: "26px",
          borderRadius: "22px",
          background: "linear-gradient(145deg, #020617, #1e293b)",
          boxShadow:
            "0 25px 60px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(255,255,255,0.08)",
          color: "#e5e7eb",
          fontFamily: "Inter, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow Effect */}
        <div
          style={{
            position: "absolute",
            inset: "-40%",
            background:
              "radial-gradient(circle at top right, rgba(56,189,248,0.35), transparent 60%)",
            pointerEvents: "none",
          }}
        />

        {/* Card Content */}
        <div style={{ position: "relative" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "22px",
            }}
          >
            <div style={{ fontSize: "20px", fontWeight: "700" }}>
              🏥 Patient Admission
            </div>

            <div
              style={{
                padding: "6px 14px",
                borderRadius: "999px",
                background: "linear-gradient(90deg, #22c55e, #4ade80)",
                fontSize: "12px",
                fontWeight: "700",
                color: "#022c22",
                textTransform: "uppercase",
              }}
            >
              {p.status}
            </div>
          </div>

          {/* Details */}
          {[
            ["Patient ID", p.patientId],
            ["Room No.", p.roomId],
            ["Room Status", p.status],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                fontSize: "15px",
              }}
            >
              <span style={{ opacity: 0.65 }}>{label}</span>
              <span style={{ fontWeight: "600" }}>{value}</span>
            </div>
          ))}

          {/* Footer */}
          <div
            style={{
              marginTop: "20px",
              textAlign: "center",
              fontSize: "13px",
              opacity: 0.7,
            }}
          >
            Registered on
            <br />
            <span style={{ fontWeight: "500" }}>
              {new Date(p.date).toLocaleString()}
            </span>
            <br />
            <br />
            {p.status === "ADMITTED" && (
              <Button onClick={handleDischarge} variant="contained">
                Discharge
              </Button>
            )}
          </div>
        </div>
      </div>
    </Page>
  );
};

export default AdmitDetails;
