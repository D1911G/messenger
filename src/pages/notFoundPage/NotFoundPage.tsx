import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
        gap: "20px",
      }}
    >
      <h1 style={{ fontSize: "72px", margin: 0 }}>404</h1>
      <p style={{ fontSize: "18px", color: "var(--text-secondary, #666)" }}>
        Страница не найдена
      </p>
      <Link
        to="/"
        style={{
          padding: "10px 20px",
          background: "var(--primary, #007bff)",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        На главную
      </Link>
    </div>
  );
}
