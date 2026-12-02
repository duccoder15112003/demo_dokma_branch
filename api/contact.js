// Vercel Serverless Function stub for POST /api/contact.
// Validates input server-side and checks honeypot before delegating to the chosen email provider.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LENGTHS = {
  fullName: 120,
  company: 160,
  country: 100,
  email: 180,
  topic: 120,
  message: 2000,
};

function sanitizeString(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON body" });
    }
  }

  if (!body || typeof body !== "object") {
    return res.status(400).json({ ok: false, error: "Missing request body" });
  }

  // Honeypot trap: silently accept spam bots without sending emails
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true, accepted: true });
  }

  const fullName = sanitizeString(body.fullName, MAX_LENGTHS.fullName);
  const company = sanitizeString(body.company, MAX_LENGTHS.company);
  const country = sanitizeString(body.country, MAX_LENGTHS.country);
  const email = sanitizeString(body.email, MAX_LENGTHS.email);
  const topic = sanitizeString(body.topic, MAX_LENGTHS.topic);
  const message = sanitizeString(body.message, MAX_LENGTHS.message);

  const errors = {};
  if (fullName.length < 2) errors.fullName = "Vui lòng nhập họ và tên.";
  if (country.length < 2) errors.country = "Vui lòng nhập quốc gia.";
  if (!EMAIL_REGEX.test(email)) errors.email = "Email không hợp lệ.";
  if (message.length < 5) errors.message = "Vui lòng nhập lời nhắn (tối thiểu 5 ký tự).";

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, errors });
  }

  // Read provider credentials exclusively from environment variables
  const provider = process.env.EMAIL_PROVIDER || "";
  const apiKey = process.env.EMAIL_API_KEY || "";
  const toEmail = process.env.CONTACT_TO_EMAIL || "";

  // TODO(email-provider): Wire up the chosen email provider (e.g., Resend / SendGrid / SMTP)
  // once Dokma confirms the provider and configures EMAIL_PROVIDER, EMAIL_API_KEY,
  // CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL on Vercel.
  const providerConfigured = Boolean(provider && apiKey && toEmail);

  return res.status(200).json({
    ok: true,
    mode: providerConfigured ? "ready-stub" : "stub",
    received: {
      topic: topic || "Phân phối / Hợp tác",
      hasCompany: Boolean(company),
    },
  });
}
