import { useState } from "react";

export default function Ex1() {
  const [name, setName] = useState<string>("Nguyen Van A");
  return <div>Ho va ten: {name}</div>;
}
