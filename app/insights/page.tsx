"use client";

import Link from "next/link";

export default function Insights() {
  const posts = [
    { slug: "ai-governance", title: "AI Governance in Enterprise", excerpt: "Why structure matters before scale." },
    { slug: "system-risk", title: "System Implementation Risk", excerpt: "What breaks after go-live." },
    { slug: "identity-access", title: "Identity & Access Governance", excerpt: "The foundation of enterprise control." }
  ];

  return (
    <main style={{
      padding: "140px 40px",
      maxWidth: "900px",
      margin: "0 auto",
      background: "#000",
      color: "#fff"
    }}>
      <h1 style={{ fontSize: "52px" }}>Insights</h1>

      <div style={{ marginTop: "50px", display: "grid", gap: "16px" }}>
        {posts.map((p) => (
          <Link key={p.slug} href={`/insights/${p.slug}`} style={{ color: "#fff", textDecoration: "none" }}>
            <div className="blog-card">
              <h2 style={{ fontSize: "18px" }}>{p.title}</h2>
              <p style={{ opacity: 0.7 }}>{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}