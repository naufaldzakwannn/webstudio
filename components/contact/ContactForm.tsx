"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { sendContact, type ContactState } from "@/app/contact/actions";

type Props = {
  /** Alamat email langsung, ditampilkan sebagai alternatif bila pengiriman gagal. */
  email: string;
  /** Pilihan jenis project. */
  projectTypes: string[];
};

const fieldClass = "block w-full rounded-none border-0 border-b border-muted bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted aria-[invalid=true]:border-foreground";

const initial: ContactState = { status: "idle" };

/**
 * Form kontak: dikirim lewat Server Action (app/contact/actions.ts) ke Resend.
 * Perlindungan spam: honeypot "website", batas waktu isi minimum, validasi dan
 * pembatas laju di server.
 *
 * Aksesibilitas: setiap input punya <label> terlihat; validasi native (required,
 * type="email") berjalan lebih dulu; galat dari server ditautkan lewat
 * aria-invalid + aria-describedby; hasil kirim diumumkan lewat role="status"
 * dan fokus dipindahkan ke pesan itu.
 */
export function ContactForm({ email, projectTypes }: Props) {
  const uid = useId();
  const [state, action, pending] = useActionState(sendContact, initial);
  const tsRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const v = state.values;
  const fe = state.fieldErrors ?? {};

  // Waktu form dimuat (diisi setelah hidrasi agar tidak beda dengan HTML server).
  useEffect(() => {
    if (tsRef.current) tsRef.current.value = String(Date.now());
  }, []);

  // Pindahkan fokus ke hasil agar pengguna keyboard/pembaca layar tidak tersesat.
  useEffect(() => {
    if (state.status !== "idle") resultRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="max-w-[44ch] focus:outline-none">
        <p className="font-display text-3xl leading-tight text-foreground">
          Terima kasih, <span className="italic">pesan Anda sudah terkirim.</span>
        </p>
        <p className="mt-4 text-base text-muted">Kami membalas dalam 1×24 jam kerja ke alamat email yang Anda tulis.</p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-8">
      <input ref={tsRef} type="hidden" name="ts" defaultValue="" />
      {/* Honeypot: disembunyikan dari pengguna dan teknologi bantu. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Jangan diisi</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor={`${uid}-name`} className="text-sm text-foreground">
          Nama <span className="text-muted">(wajib)</span>
        </label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          required
          maxLength={100}
          autoComplete="name"
          defaultValue={v?.name}
          aria-invalid={fe.name ? true : undefined}
          aria-describedby={fe.name ? `${uid}-name-err` : undefined}
          className={fieldClass}
        />
        {fe.name && <FieldError id={`${uid}-name-err`}>{fe.name}</FieldError>}
      </div>

      <div>
        <label htmlFor={`${uid}-email`} className="text-sm text-foreground">
          Email <span className="text-muted">(wajib)</span>
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          defaultValue={v?.email}
          aria-invalid={fe.email ? true : undefined}
          aria-describedby={fe.email ? `${uid}-email-err` : undefined}
          className={fieldClass}
        />
        {fe.email && <FieldError id={`${uid}-email-err`}>{fe.email}</FieldError>}
      </div>

      <div>
        <label htmlFor={`${uid}-type`} className="text-sm text-foreground">
          Jenis project
        </label>
        <select id={`${uid}-type`} name="type" defaultValue={v?.type ?? ""} className={fieldClass}>
          <option value="">Belum yakin</option>
          {projectTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="text-sm text-foreground">
          Ceritakan project Anda <span className="text-muted">(wajib)</span>
        </label>
        <p id={`${uid}-hint`} className="mt-1 text-xs text-muted">
          Tujuan, siapa audiensnya, dan kapan Anda ingin selesai sudah cukup untuk memulai.
        </p>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          rows={6}
          maxLength={5000}
          defaultValue={v?.message}
          aria-invalid={fe.message ? true : undefined}
          aria-describedby={fe.message ? `${uid}-hint ${uid}-message-err` : `${uid}-hint`}
          className={fieldClass}
        />
        {fe.message && <FieldError id={`${uid}-message-err`}>{fe.message}</FieldError>}
      </div>

      <div className="flex flex-col items-start gap-4">
        <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
          {pending ? "Mengirim…" : "Kirim pesan"}
        </Button>
        <div ref={resultRef} tabIndex={-1} role="status" className="max-w-[44ch] text-sm text-foreground focus:outline-none">
          {state.status === "error" && (
            <p>
              {state.message}
              {!state.fieldErrors && (
                <>
                  {" "}
                  Atau kirim langsung ke{" "}
                  <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-accent">
                    {email}
                  </a>
                  .
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1 text-sm text-foreground">
      {children}
    </p>
  );
}
