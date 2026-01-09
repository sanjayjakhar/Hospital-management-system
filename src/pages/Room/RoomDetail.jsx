import React from 'react'
import { useParams } from 'react-router-dom';
import { useRoom } from '../../components/RoomProvider/roomprovider';
import Page from '../../components/Page';

const RoomDetail = () => {
    const { id } = useParams();
  const { getRoom } = useRoom();
   const p = getRoom(id);

  if (!p) {
    return <h3>Room not found </h3>;
  }

  return (
    <Page>
  <div
  style={{
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <div
    style={{
      maxWidth: "420px",
      width: "100%",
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
          🛏️ Room Details
        </div>

        <div
          style={{
            padding: "6px 14px",
            borderRadius: "999px",
            background:
              p.status === "FREE"
                ? "linear-gradient(90deg, #22c55e, #4ade80)"
                : "linear-gradient(90deg, #ef4444, #f87171)",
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
        ["Room ID", p.id],
        ["Room No.", p.roomNo],
        ["Room Type", p.type],
        ["Room Cost", `₹ ${p.cost}`],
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
      </div>
    </div>
  </div>
</div>

</Page>


  )
}

export default RoomDetail