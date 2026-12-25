import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { navItems } from "@/lib/data/site";

export const metadata: Metadata = { title: "Halaman tidak ditemukan" };

export default function NotFound() {
  return (
    <>
      <PageHeader
        kicker="Kode 404"
        title={
          <>
            Halaman ini <span className="italic">tidak ada di sini.</span>
          </>
        }
        lead="Alamatnya mungkin salah ketik, atau halamannya sudah kami pindahkan. Dari sini Anda bisa lanjut ke bagian lain."
      />

      <Container className="pb-24 md:pb-36">
        <Button href="/" size="lg">
          Kembali ke beranda
        </Button>

        <section aria-labelledby="notfound-links" className="mt-16 md:mt-20">
          <h2 id="notfound-links" className="font-mono text-xs font-normal text-muted">
            Atau langsung ke
          </h2>
          <ul role="list" className="mt-3 flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-3 font-display text-2xl text-foreground underline decoration-border underline-offset-8 transition-colors duration-200 hover:text-accent hover:decoration-accent md:text-3xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
