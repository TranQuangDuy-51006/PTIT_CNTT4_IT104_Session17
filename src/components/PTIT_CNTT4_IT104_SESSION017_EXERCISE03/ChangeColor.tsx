import { useState } from "react";

export default function ChangeColor() {
  const [color, setColor] = useState<string>("black");
  const handleColor = () => {
    setColor("red");
  };
  return (
    <div>
      <p style={{ color: `${color}` }}>Tiu de van ban</p>
      <button onClick={handleColor}>Thay doi mau</button>
    </div>
  );
}
