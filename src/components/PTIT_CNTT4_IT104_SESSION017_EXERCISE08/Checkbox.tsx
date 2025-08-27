import React, { useState } from "react";

export default function Checkbox() {
  const list = ["Lien Quan", "Pubg", "TFT", "FiFai"];
  const [suki, setSuki] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (e.target.checked) {
      setSuki([...suki, value]);
    } else {
      setSuki(suki.filter((item) => item !== value));
    }
  };

  return (
    <div>
      <p>So thich: {JSON.stringify(suki)}</p>
      {list.map((v, i) => (
        <div>
          <input type="checkbox" value={v} onChange={handleChange} />
          <label key={i}>{v}</label>
        </div>
      ))}
    </div>
  );
}
