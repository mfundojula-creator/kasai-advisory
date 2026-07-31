export default function Home() {
  const sections = [
    {
      title: "We help businesses grow.",
      body: "Whether that's entering new markets, unlocking new opportunities or building partnerships that matter.",
    },
    {
      title: "We solve complex problems.",
      body: "Commercial, operational and strategic challenges require clear thinking, sound judgement and practical execution.",
    },
    {
      title: "We create momentum.",
      body: "Helping organisations move from ambition to action through disciplined execution and experienced support.",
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
        {/* HERO */}

        <section
          style={{
            minHeight: "70vh",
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
              opacity: .45,
              marginBottom: 28,
            }}
          >
            Independent Business Advisory
          </div>

          <h1
            style={{
              fontSize: 92,
              lineHeight: .96,
              letterSpacing: "-5px",
              maxWidth: 900,
              margin: 0,
            }}
          >
            We partner with ambitious businesses.
          </h1>

          <p
            style={{
              marginTop: 48,
              maxWidth: 760,
              fontSize: 26,
              lineHeight: 1.8,
              color: "#a0a0a0",
            }}
          >
            Not as consultants.
            <br />
            <br />
            As trusted advisors.
            <br />
            <br />
            Working alongside founders, executives and investors to
            navigate complexity, unlock opportunity and create lasting
            value.
          </p>
        </section>

        {/* WHAT WE DO */}

        <section
          style={{
            marginTop: 140,
          }}
        >
          {sections.map((item) => (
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
                  marginBottom: 26,
                  letterSpacing: "-2px",
                }}
              >
                {item.title}
              </h2>

              <p
                style={{
                  maxWidth: 720,
                  fontSize: 22,
                  lineHeight: 1.9,
                  color: "#9f9f9f",
                }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </section>

        {/* EXPERIENCE */}

        <section
          style={{
            marginTop: 120,
            paddingTop: 70,
            borderTop: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <div
            style={{
              fontSize: 14,
              letterSpacing: 3,
              textTransform: "uppercase",
              opacity: .45,
              marginBottom: 40,
            }}
          >
            Selected Experience
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: 24,
            }}
          >
            {[
              "Business Growth",
              "Capital Raising",
              "Business Transformation",
              "Turnaround",
              "Strategic Partnerships",
              "International Projects",
            ].map((item) => (
              <div key={item} className="service-card">
                <h2
                  style={{
                    fontSize: 30,
                    marginBottom: 12,
                  }}
                >
                  {item}
                </h2>

                <p
                  style={{
                    color: "#8f8f8f",
                    lineHeight: 1.8,
                  }}
                >
                  Experience supporting organisations through complex strategic, commercial and operational challenges.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section
          style={{
            marginTop: 160,
            paddingTop: 70,
            borderTop: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <div
            style={{
              fontSize: 14,
              letterSpacing: 3,
              textTransform: "uppercase",
              opacity: .45,
            }}
          >
            Need support?
          </div>

          <h2
            style={{
              fontSize: 60,
              marginTop: 24,
              marginBottom: 30,
              letterSpacing: "-2px",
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
              marginBottom: 40,
            }}
          >
            Every business reaches moments where experience makes the
            difference. We'd welcome the opportunity to discuss yours.
          </p>

          <a
            href="mailto:hello@kasai.co.za"
            style={{
              fontSize: 34,
              fontWeight: 600,
            }}
          >
            hello@kasai.co.za
          </a>
        </section>
      </div>
    </main>
  );
}