import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "brown",
      color: "white"
    }}>
      <h2>Foodies</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link href="/" style={{ color: "white" }}>Home</Link>
        <Link href="/menu" style={{ color: "white" }}>Menu</Link>
        <Link href="/contact" style={{ color: "white" }}>Contact</Link>
      </div>
    </nav>
  );
}