import { useState } from "react";
interface ToggleState {
  text: string;
  display: string;
}
export default function Toggle() {
  const [toggle, setToggle] = useState<ToggleState>({
    text: "An",
    display: "block",
  });
  const handleDisplay = () => {
    setToggle({
      text: toggle.text === "Hien" ? "An" : "Hien",
      display: toggle.display === "none" ? "block" : "none",
    });
  };
  return (
    <div>
      <button onClick={handleDisplay}>{toggle.text}</button>
      <p style={{ display: `${toggle.display}` }}>Tiu de van ban</p>
    </div>
  );
}
