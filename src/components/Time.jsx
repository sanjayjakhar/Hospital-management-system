import React, { useEffect, useState } from "react";

const Time = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    setInterval(() => {
      setDate(new Date());
    }, 1000);
  }, []);

  return (
    <div className="systemTime" style={{ display: "flex", gap: "5px" }}>
      <div className="time">{date.toLocaleTimeString()}</div>
      <div className="date">{date.toLocaleDateString()}</div>
    </div>
  );
};

export default Time;
