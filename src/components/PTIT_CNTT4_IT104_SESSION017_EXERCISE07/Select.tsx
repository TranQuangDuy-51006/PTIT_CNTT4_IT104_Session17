import React, { useState } from "react";

export default function Select() {
  const [text, setText] = useState<string>("");
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setText(e.target.value);
  };
  return (
    <div>
      <p>Thanh Pho: {text}</p>
      <select onChange={handleChange} name="" id="">
        <option value="">-- Chon Thanh Pho--</option>
        <option value="Ha Noi">Ha Noi</option>
        <option value="Tp Ho Chi Minh">Tp Ho Chi Minh</option>
        <option value="Thanh Hoa">Thanh Hoa</option>
        <option value="Hai Phong">Hai Phong</option>
      </select>
    </div>
  );
}
