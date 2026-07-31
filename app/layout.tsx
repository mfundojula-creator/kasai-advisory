import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Kasai | Multidisciplinary Business Advisory",
  description:
    "Kasai is a multidisciplinary business advisory practice partnering with ambitious businesses through growth, fundraising, transformation and turnaround.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={manrope.className}
        style={{
          margin: 0,
          background: "#000",
          color: "#fff",
        }}
      >
        {/* Navigation */}

        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            zIndex: 1000,
            background: "rgba(0,0,0,.72)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            borderBottom: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <div
            style={{
              maxWidth: "1180px",
              margin: "0 auto",
              padding: "22px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Link
              href="/"
              style={{
                color: "#fff",
                textDecoration: "none",
                textTransform: "uppercase",
                fontWeight: 700,
                letterSpacing: ".22em",
                fontSize: 15,
              }}
            >
              KASAI
            </Link>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 40,
                fontSize: 15,
              }}
            >
              <Link href="/insights">Insights</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        {children}

        {/* Footer */}

        <footer
          style={{
            marginTop: 120,
            borderTop: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <div
            style={{
              maxWidth: "1180px",
              margin: "0 auto",
              padding: "70px 40px",
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: ".22em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              KASAI
            </div>


            <div
              style={{
                color: "#9f9f9f",
                lineHeight: 1.8,
                marginBottom: 26,
              }}
            >
              <div>hello@kasai.co.za</div>
              <div>Durban, South Africa</div>
            </div>

            <div
              style={{
                color: "#666",
                fontSize: 14,
              }}
            >
              © 2026 Kasai. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}