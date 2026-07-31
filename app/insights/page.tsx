"use client";

import { useMemo, useState } from "react";
import { news } from "../data/news";

export default function InsightsPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return news.filter((article) =>
      (
        article.headline +
        article.source +
        article.summary +
        article.tags.join(" ")
      )
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <main>
      <div
        style={{
          maxWidth: "980px",
          margin: "0 auto",
          padding: "170px 40px 120px",
        }}
      >
        <div
          style={{
            fontSize: 14,
            letterSpacing: 3,
            textTransform: "uppercase",
            opacity: .45,
            marginBottom: 24,
          }}
        >
          Insights
        </div>

        <h1
          style={{
            fontSize: 72,
            lineHeight: 1,
            letterSpacing: "-4px",
            marginBottom: 30,
          }}
        >
          Business Insights
        </h1>

        <p
          style={{
            color: "#9f9f9f",
            fontSize: 22,
            lineHeight: 1.8,
            maxWidth: 700,
            marginBottom: 60,
          }}
        >
          Curated business news relevant to South African founders,
          investors and growing businesses.
        </p>

        <input
          type="text"
          placeholder="Search insights..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "18px 20px",
            marginBottom: 60,
            background: "#0b0b0b",
            border: "1px solid rgba(255,255,255,.1)",
            color: "white",
            fontSize: 18,
            outline: "none",
          }}
        />

        {filtered.map((article) => (
          <article
            key={article.slug}
            style={{
              padding: "40px 0",
              borderTop: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 30,
                fontWeight: 600,
                lineHeight: 1.35,
                display: "block",
                marginBottom: 18,
              }}
            >
              {article.headline}
            </a>

            <p
              style={{
                color: "#9f9f9f",
                fontSize: 19,
                lineHeight: 1.8,
                marginBottom: 22,
              }}
            >
              {article.summary}
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginBottom: 20,
              }}
            >
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 13,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    color: "#888",
                    border: "1px solid rgba(255,255,255,.08)",
                    padding: "6px 10px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              style={{
                color: "#777",
                fontSize: 15,
              }}
            >
              {article.source} • {article.date}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}