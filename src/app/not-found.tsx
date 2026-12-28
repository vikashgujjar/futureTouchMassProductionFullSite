import Link from "next/link";

/*
 * Shared by the gallery and every website, so it carries its own few styles inline: importing the gallery's stylesheet
 * or fonts here would make every page of every website download them too.
 */
export default function NotFound() {
  return (
    <main
      id="main"
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        textAlign: "center",
        background: "#0c0c0d",
        color: "#f3efe8",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <div>
        <p style={{ fontFamily: "ui-monospace, monospace", fontSize: 14, color: "#d9ff3f" }}>404</p>
        <h1 style={{ marginTop: 16, fontSize: "clamp(3rem, 9vw, 6rem)", lineHeight: 0.95 }}>
          This page left
          <br />
          <em style={{ color: "#a6a29b" }}>the building.</em>
        </h1>
        <p style={{ margin: "24px auto 0", maxWidth: 440, color: "rgb(243 239 232 / 0.6)", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
          The page you&apos;re looking for doesn&apos;t exist. Head back to the library to browse every design.
        </p>
        <Link
          href="/"
          style={{ display: "inline-block", marginTop: 40, padding: "12px 24px", borderRadius: 999, background: "#d9ff3f", color: "#0c0c0d", fontFamily: "system-ui, sans-serif", fontWeight: 600, textDecoration: "none" }}
        >
          ← Back to the library
        </Link>
      </div>
    </main>
  );
}
