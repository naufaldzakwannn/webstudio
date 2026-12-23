"use client";

import { siteConfig } from "@/lib/data/site";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, background: "#F6F5F1", color: "#15161B", fontFamily: "system-ui, sans-serif" }}>
        <title>Terjadi kesalahan</title>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "96px 24px" }}>
          <p style={{ margin: 0, fontFamily: "ui-monospace, monospace", fontSize: 12, color: "#6E6F76" }}>
            Ada yang tidak beres
          </p>
          <h1
            style={{
              margin: "12px 0 0",
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontWeight: 400,
              fontSize: "clamp(2.25rem, 8vw, 3.5rem)",
              lineHeight: 1.05,
            }}
          >
            Website sedang <em>bermasalah.</em>
          </h1>
          <p style={{ margin: "24px 0 0", fontSize: 18, lineHeight: 1.6, color: "#6E6F76" }}>
            Ini kesalahan di pihak kami, bukan Anda. Coba muat ulang; kalau masih sama, kabari kami lewat email.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 32,
              height: 48,
              padding: "0 28px",
              border: 0,
              borderRadius: 6,
              background: "#2645F5",
              color: "#FFFFFF",
              fontSize: 16,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Coba lagi
          </button>
          <p style={{ margin: "32px 0 0", fontSize: 14, color: "#6E6F76" }}>
            Email kami:{" "}
            <a href={`mailto:${siteConfig.email}`} style={{ color: "#15161B" }}>
              {siteConfig.email}
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
