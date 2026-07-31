"use client";

import { useMemo, useState } from "react";

const articles = [
  {
    date: "31 Jul 2026",
    source: "Business Day",
    headline:
      "Manufacturing confidence edges higher despite continued power constraints",
    url: "https://www.businesslive.co.za/",
  },
  {
    date: "30 Jul 2026",
    source: "Moneyweb",
    headline:
      "SMEs remain cautious as borrowing costs continue to weigh on expansion",
    url: "https://www.moneyweb.co.za/",
  },
  {
    date: "29 Jul 2026",
    source: "Engineering News",
    headline:
      "KwaZulu-Natal logistics investment expected to support regional growth",
    url: "https://www.engineeringnews.co.za/",
  },
  {
    date: "28 Jul 2026",
    source: "BusinessTech",
    headline:
      "Government outlines new measures aimed at improving ease of doing business",
    url: "https://businesstech.co.za/",
  },
  {
    date: "27 Jul 2026",
    source: "News24 Business",
    headline:
      "Small businesses continue adapting to shifting consumer demand",
    url: "https://www.news24.com/fin24",
  },
];

export default function InsightsPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return articles.filter((article) =>
      (
        article.headline +
        article.source +
        article.date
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
            marginBottom: 28,
          }}
        >
          Insights
        </h1>

        <p
          style={{
            maxWidth: 700,
            color: "#9f9f9f",
            fontSize: 22,
            lineHeight: 1.8,
            marginBottom: 60,
          }}
        >
          Curated news and developments shaping business, industry and
          the economy, with a focus on South Africa and KwaZulu-Natal.
        </p>

        <input
          type="text"
          placeholder="Search insights..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "18px 22px",
            marginBottom: 60,
            borderRadius: 0,
            border: "1px solid rgba(255,255,255,.12)",
            background: "#0b0b0b",
            color: "#fff",
            fontSize: 18,
            outline: "none",
          }}
        />

        {filtered.length === 0 && (
          <div
            style={{
              color: "#777",
              padding: "50px 0",
            }}
          >
            No insights found.
          </div>
        )}

        {filtered.map((article) => (
          <article
            key={article.headline}
            style={{
              padding: "38px 0",
              borderTop: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 28,
                fontWeight: 600,
                lineHeight: 1.4,
                display: "block",
                marginBottom: 18,
                textDecoration: "none",
              }}
            >
              {article.headline}
            </a>

            <div
              style={{
                color: "#8a8a8a",
                fontSize: 15,
              }}
            >
              {article.date} • {article.source}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}