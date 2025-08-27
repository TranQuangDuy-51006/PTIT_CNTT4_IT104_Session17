import React, { useState } from "react";

export default function CounText() {
  const [text, setText] = useState<string>("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  return (
    <div>
      <input value={text} onChange={handleChange} type="text" />
      <p>{text.length}</p>
    </div>
  );
}
