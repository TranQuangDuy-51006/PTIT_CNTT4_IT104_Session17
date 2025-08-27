import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Ex2() {
  const [product, setProduct] = useState<Product>({
    id: 1,
    name: "Gucci Bag",
    price: 40000,
    quantity: 1,
  });
  return (
    <div>
      <h2>Thong tin san pham</h2>
      <p>Id: {product.id}</p>
      <p>Name: {product.name}</p>
      <p>Price: {product.price}$</p>
      <p>Quantity: {product.quantity}</p>
    </div>
  );
}
