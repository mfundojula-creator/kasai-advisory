import "./globals.css";

export const metadata = {
  title: "Kasai Advisory",
  description: "Technology, Risk & Finance Advisory"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>

      <body>
        <nav style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 40px",
          borderBottom: "1px solid #1f1f1f",
          position: "sticky",
          top: 0,
          background: "#000"
        }}>
          <div style={{ letterSpacing: "4px", fontSize: "13px" }}>
            KASAI
          </div>

          <div style={{ display: "flex", gap: "24px", fontSize: "13px", opacity: 0.75 }}>
            <a href="/" style={{ color: "#fff", textDecoration: "none" }}>Home</a>
            <a href="/insights" style={{ color: "#fff", textDecoration: "none" }}>Insights</a>
            <a href="/contact" style={{ color: "#fff", textDecoration: "none" }}>Contact</a>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}