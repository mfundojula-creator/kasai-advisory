export default function Home() {
  const services = [
    "Project Assurance",
    "Post Implementation Reviews",
    "AI Risk & Governance",
    "Identity & Access Governance",
    "BI Reporting (SAP / Microsoft / Sage)",
    "Agentic AI Deployment",
    "AI Training & Enablement",
    "Strategy Advisory"
  ];

  return (
    <main>
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "140px 40px"
      }}>

        {/* HERO */}
        <h1 style={{
          fontSize: "72px",
          lineHeight: 1.05
        }}>
          Enterprise advisory<br />for modern businesses.
        </h1>

        <p style={{
          marginTop: "30px",
          fontSize: "18px",
          opacity: 0.75,
          maxWidth: "780px",
          lineHeight: 1.7
        }}>
          Kasai Advisory delivers technology, risk and finance expertise
          to help organisations operate with control, clarity, and scale.
        </p>

        {/* SERVICES */}
        <div style={{
          marginTop: "100px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px"
        }}>
          {services.map((s) => (
            <div key={s} className="service-card">
              {s}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: "120px" }}>
          <h2 style={{ fontSize: "22px" }}>
            Work with Kasai Advisory
          </h2>

          <p style={{
            marginTop: "10px",
            opacity: 0.7,
            maxWidth: "650px"
          }}>
            Advisory grounded in enterprise experience across complex systems and regulated environments.
          </p>
        </div>

      </div>
    </main>
  );
}