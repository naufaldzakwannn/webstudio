"use server";

import { headers } from "next/headers";
import { siteConfig } from "@/lib/data/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; type: string; message: string };
};

const MAX = { name: 100, email: 254, type: 100, message: 5000 };
const MIN_FILL_MS = 3000; // manusia tidak mengisi form dalam < 3 detik
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) hits.clear();
  return recent.length > MAX_HITS;
}

function str(data: FormData, key: string) {
  const v = data.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function sendContact(_prev: ContactState, data: FormData): Promise<ContactState> {
  const values = {
    name: str(data, "name"),
    email: str(data, "email"),
    type: str(data, "type"),
    message: str(data, "message"),
  };

  if (str(data, "website")) return { status: "success" };

  const started = Number(str(data, "ts"));
  if (started && Date.now() - started < MIN_FILL_MS) return { status: "success" };

  const fieldErrors: NonNullable<ContactState["fieldErrors"]> = {};
  if (!values.name) fieldErrors.name = "Nama wajib diisi.";
  else if (values.name.length > MAX.name) fieldErrors.name = `Maksimal ${MAX.name} karakter.`;
  if (!values.email) fieldErrors.email = "Email wajib diisi.";
  else if (!EMAIL_RE.test(values.email) || values.email.length > MAX.email)
    fieldErrors.email = "Format email tampak belum benar.";
  if (!values.message) fieldErrors.message = "Ceritakan sedikit tentang project Anda.";
  else if (values.message.length > MAX.message) fieldErrors.message = `Maksimal ${MAX.message} karakter.`;
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Ada isian yang perlu diperbaiki.", fieldErrors, values };
  }
  values.type = values.type.slice(0, MAX.type);

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: `Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.`,
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from = process.env.CONTACT_FROM_EMAIL; // wajib: alamat di domain yang sudah diverifikasi di Resend
  if (!apiKey || !from) {
    console.error("[contact] RESEND_API_KEY / CONTACT_FROM_EMAIL belum diatur");
    return { status: "error", message: unavailable(), values };
  }

  const safeName = values.name.replace(/[\r\n]+/g, " ");
  const text = [
    `Nama: ${safeName}`,
    `Email: ${values.email}`,
    `Jenis project: ${values.type || "Belum yakin"}`,
    "",
    values.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `${siteConfig.name} <${from}>`,
        to: [to],
        reply_to: values.email,
        subject: `Project baru${values.type ? ` (${values.type})` : ""} — ${safeName}`.slice(0, 200),
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend menolak:", res.status, await res.text().catch(() => ""));
      return { status: "error", message: unavailable(), values };
    }
  } catch (err) {
    console.error("[contact] gagal menghubungi Resend:", err);
    return { status: "error", message: unavailable(), values };
  }

  return { status: "success" };
}

function unavailable() {
  return "Pesan belum terkirim karena gangguan di pihak kami. Coba lagi sebentar lagi.";
}
