import nodemailer from "nodemailer";
import { CONTACT_EMAIL, type ContactBrief } from "@/lib/contact";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 12_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseBrief(value: unknown): ContactBrief | null {
  if (!isRecord(value)) return null;

  const { projectType, stage, timeline, budget, name, email, message } = value;
  if (
    typeof projectType !== "string" ||
    typeof stage !== "string" ||
    typeof timeline !== "string" ||
    typeof budget !== "string" ||
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return null;
  }

  const brief = {
    projectType: projectType.trim(),
    stage: stage.trim(),
    timeline: timeline.trim(),
    budget: budget.trim(),
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  };

  if (
    brief.projectType.length < 1 ||
    brief.projectType.length > 100 ||
    brief.stage.length < 1 ||
    brief.stage.length > 100 ||
    brief.timeline.length < 1 ||
    brief.timeline.length > 100 ||
    brief.budget.length < 1 ||
    brief.budget.length > 100 ||
    brief.name.length < 2 ||
    brief.name.length > 120 ||
    brief.email.length > 254 ||
    !EMAIL_PATTERN.test(brief.email) ||
    brief.message.length < 10 ||
    brief.message.length > 1000
  ) {
    return null;
  }

  return brief;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host");
  if (!origin || !requestHost) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }
  if (originUrl.host !== requestHost.toLowerCase()) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Expected a JSON request." }, { status: 415 });
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return Response.json({ error: "Invalid contact brief." }, { status: 400 });
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  if (!isRecord(payload) || typeof payload.website !== "string") {
    return Response.json({ error: "Invalid contact brief." }, { status: 400 });
  }
  if (payload.website.trim()) {
    return Response.json({ error: "Invalid contact brief." }, { status: 400 });
  }

  const brief = parseBrief(payload);
  if (!brief) {
    return Response.json({ error: "Please check the contact form fields." }, { status: 400 });
  }

  const user = process.env.GMAIL_SMTP_USER?.trim();
  const appPassword = process.env.GMAIL_SMTP_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !appPassword) {
    console.error("Contact email is not configured. Set GMAIL_SMTP_USER and GMAIL_SMTP_APP_PASSWORD.");
    return Response.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass: appPassword },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  try {
    await transporter.sendMail({
      from: { name: "Portfolio Amadou", address: user },
      to: CONTACT_EMAIL,
      replyTo: brief.email,
      subject: "Nouveau brief reçu depuis votre portfolio",
      text: [
        "Nouveau brief reçu depuis le portfolio.",
        "",
        `Projet : ${brief.projectType}`,
        `Stade : ${brief.stage}`,
        `Délai : ${brief.timeline}`,
        `Budget : ${brief.budget}`,
        `Nom : ${brief.name}`,
        `E-mail : ${brief.email}`,
        "",
        "Détails :",
        brief.message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Could not send contact brief by email.", error);
    return Response.json({ error: "Could not send the contact brief." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
