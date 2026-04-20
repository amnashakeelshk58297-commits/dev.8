import Image from "next/image";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Welcome to Foodies 🍔</h1>
      <p>Best food in town</p>

      <Image src="/food.jpg" alt="food" width={400} height={250} />

      <h2 style={{ marginTop: "20px" }}>Special Offer</h2>
      <p>Buy 1 Get 1 Free 🍕</p>
    </div>
  );
}