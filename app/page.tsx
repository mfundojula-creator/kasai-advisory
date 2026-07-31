import Reveal from "@/components/Reveal";
import Link from "next/link";

export default function Home() {
  const philosophy = [
    {
      title: "We help businesses grow.",
      body: "Whether entering new markets, securing capital or identifying new opportunities, we help ambitious organisations achieve sustainable growth.",
    },
    {
      title: "We solve complex problems.",
      body: "Commercial, operational and strategic challenges require clear thinking, sound judgement and practical execution.",
    },
    {
      title: "We create momentum.",
      body: "Working alongside founders, executives and investors to turn ambition into measurable outcomes.",
    },
  ];

  const capabilities = [
    {
      title: "Business Growth",
      body: "Supporting ambitious organisations as they expand, scale and unlock sustainable opportunities.",
    },
    {
      title: "Fundraising & Structuring",
      body: "Helping founders, investors and stakeholders structure transactions, raise capital and position businesses for investment.",
    },
    {
      title: "Transformation & Turnaround",
      body: "Supporting organisations through periods of change, repositioning and performance improvement.",
    },
  ];

  return (
    <main>
      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "170px 40px 120px",
        }}
      >
        <Reveal>
          <section
            style={{
              minHeight: "72vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: 14,
                letterSpacing: 3,
                textTransform: "uppercase",
                opacity: 0.45,
                marginBottom: 30,
              }}
            >
              Multidisciplinary Business Advisory
            </div>

            <h1
              style={{
                fontSize: 92,
                lineHeight: 0.95,
                letterSpacing: "-5px",
                maxWidth: 900,
                margin: 0,
              }}
            >
              We partner with ambitious businesses.
            </h1>

            <div
              style={{
                marginTop: 70,
                maxWidth: 760,
              }}
            >
              <div
                style={{
                  fontSize: 34,
                  lineHeight: 1.45,
                  marginBottom: 28,
                }}
              >
                Not just consultants.
                <br />
                <strong style={{ fontWeight: 600 }}>
                  Trusted advisors.
                </strong>
              </div>

              <p
                style={{
                  color: "#9f9f9f",
                  fontSize: 22,
                  lineHeight: 1.9,
                }}
              >
                We work alongside founders, executives and investors through
                periods of growth, fundraising, transformation and complex
                strategic change.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section style={{ marginTop: 120 }}>
            {philosophy.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: "70px 0",
                  borderTop: "1px solid rgba(255,255,255,.08)",
                }}
              >
                <h2
                  style={{
                    fontSize: 52,
                    letterSpacing: "-2px",
                    marginBottom: 24,
                  }}
                >
                  {item.title}
                </h2>

                <p
                  style={{
                    maxWidth: 760,
                    color: "#9f9f9f",
                    fontSize: 22,
                    lineHeight: 1.9,
                  }}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </section>
        </Reveal>

        <Reveal>
          <section
            style={{
              marginTop: 130,
              paddingTop: 70,
              borderTop: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <div
              style={{
                fontSize: 14,
                letterSpacing: 3,
                textTransform: "uppercase",
                opacity: 0.45,
                marginBottom: 50,
              }}
            >
              Where we add value
            </div>

            {capabilities.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: "42px 0",
                  borderTop: "1px solid rgba(255,255,255,.08)",
                }}
              >
                <h2
                  style={{
                    fontSize: 38,
                    marginBottom: 16,
                  }}
                >
                  {item.title}
                </h2>

                <p
                  style={{
                    maxWidth: 720,
                    color: "#9f9f9f",
                    fontSize: 20,
                    lineHeight: 1.9,
                  }}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </section>
        </Reveal>

        <Reveal>
          <section
            style={{
              marginTop: 160,
              paddingTop: 70,
              borderTop: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <h2
              style={{
                fontSize: 58,
                letterSpacing: "-2px",
                marginBottom: 24,
              }}
            >
              Let's start a conversation.
            </h2>

            <p
              style={{
                maxWidth: 700,
                color: "#9f9f9f",
                fontSize: 22,
                lineHeight: 1.9,
                marginBottom: 44,
              }}
            >
              Every business reaches moments where experience makes the
              difference. We'd welcome the opportunity to discuss yours.
            </p>

            <div
              style={{
                display: "flex",
                gap: 40,
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/contact"
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                Contact Kasai
              </Link>

              <Link
                href="/insights"
                style={{
                  fontSize: 24,
                  color: "#9f9f9f",
                }}
              >
                Browse Insights
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}