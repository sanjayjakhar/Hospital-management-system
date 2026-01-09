import { Button } from "@mui/material";
import { useEffect, useMemo, useState } from "react";

const Test = () => {
  const [a, setA] = useState(0);

  const aa = useMemo(() => a * 5, [a]);

  useEffect(() => {
    const aa = setInterval(() => {
      setA((prevalue) => prevalue + 1);
    }, 1000);
  }, []);

  return (
    <div id="container">
      {a} : {aa}
    </div>
  );
};

export default Test;
