"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/data/site";

function getDigest(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "digest" in error) {
    const { digest } = error as { digest?: unknown };
    return typeof digest === "string" ? digest : undefined;
  }
  return undefined;
}

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const digest = getDigest(error);

  useEffect(() => {
    document.getElementById("error-heading")?.focus();
    console.error(error);
  }, [error]);

  return (
    <>
      <PageHeader
        kicker="Ada yang tidak beres"
        headingId="error-heading"
        focusable
        title={
          <>
            Halaman ini <span className="italic">gagal dimuat.</span>
          </>
        }
        lead="Ini kesalahan di pihak kami, bukan Anda. Coba muat ulang; kalau masih sama, kabari kami lewat email."
      />

      <Container className="pb-24 md:pb-36">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button size="lg" onClick={() => retry()}>
            Coba lagi
          </Button>
          <Button href="/" variant="secondary" size="lg">
            Kembali ke beranda
          </Button>
        </div>

        <p className="mt-10 text-sm text-muted">
          Email kami:{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="-my-3 inline-block py-3 text-foreground underline underline-offset-4 transition-colors hover:text-accent"
          >
            {siteConfig.email}
          </a>
        </p>
        {digest && (
          <p className="mt-2 font-mono text-xs text-muted">Kode referensi: {digest}</p>
        )}
      </Container>
    </>
  );
}
