import { notFound } from "next/navigation";

const posts: Record<string, { title: string; content: string }> = {
  "ai-governance": {
    title: "AI Governance in Enterprise",
    content:
      "Most AI initiatives fail not because of technology, but because governance frameworks are not defined early. Enterprises need control layers around data, models, and decision automation before scaling."
  },
  "system-risk": {
    title: "System Implementation Risk",
    content:
      "Post go-live environments often fail due to weak testing, unclear ownership, and insufficient validation of business processes under real conditions."
  },
  "identity-access": {
    title: "Identity & Access Governance",
    content:
      "Access control remains one of the most underestimated enterprise risks. Poor IAM design leads to compliance failures and operational exposure."
  }
};

export default function Page({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];

  if (!post) return notFound();

  return (
    <main style={{
      padding: "140px 40px",
      maxWidth: "800px",
      margin: "0 auto",
      backgroundColor: "#000",
      color: "#fff",
      minHeight: "100vh"
    }}>
      <h1 style={{ fontSize: "42px" }}>{post.title}</h1>

      <p style={{
        marginTop: "30px",
        opacity: 0.75,
        lineHeight: 1.7,
        fontSize: "16px"
      }}>
        {post.content}
      </p>
    </main>
  );
}