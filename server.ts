import dotenv from "dotenv";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import rateLimit from "express-rate-limit";

// Load environment variables before any configuration or server start
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

// Mask helper for sensitive secrets in logs
const maskString = (str?: string) => {
  if (!str) return "NOT CONFIGURED";
  if (str.length <= 4) return "****";
  return str.substring(0, 2) + "****" + str.substring(str.length - 2);
};

// Error categorization helper for Nodemailer logs
function logNodemailerError(error: any) {
  const errMessage = error?.message || "";
  const errCode = error?.code || "";
  
  if (errCode === "EAUTH" || errMessage.includes("Invalid login") || errMessage.includes("535-5.7.8") || errMessage.includes("535")) {
    console.error("❌ SMTP Authentication Failed");
    if (errMessage.toLowerCase().includes("gmail")) {
      console.error("❌ Gmail rejected login");
      console.error("❌ Invalid App Password");
    }
  } else if (errMessage.includes("recipient") || errMessage.includes("550") || error?.rejected?.length > 0) {
    console.error("❌ Recipient rejected");
  } else if (errCode === "ETIMEDOUT" || errMessage.includes("timeout")) {
    console.error("❌ Connection timeout");
  } else {
    console.error("❌ SMTP Connection/Handshake Failed");
  }
  console.error("Complete Nodemailer error logs:", error);
}

// XSS / HTML Injection sanitization helper
function sanitizeInput(str: string): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust reverse proxy (necessary when hosted behind Cloud Run / Nginx load balancers)
  app.set("trust proxy", 1);

  // Middleware for parsing requests
  app.use(express.json());

  // Set up professional API rate limiting for the contact endpoint (max 5 requests per 15 minutes per IP)
  const contactRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests from this IP. Please try again after 15 minutes." },
  });

  // Log SMTP server configuration parameters on application startup
  const smtpHost = process.env.SMTP_HOST || "";
  const smtpPort = process.env.SMTP_PORT || "";
  const smtpUser = process.env.SMTP_USER || "";
  const contactEmail = process.env.CONTACT_EMAIL || "";

  console.log("==================================================");
  console.log("🚀 SMTP Production Parameters Loaded:");
  console.log(`SMTP Host:     ${smtpHost || "MISSING"}`);
  console.log(`SMTP Port:     ${smtpPort || "MISSING"}`);
  console.log(`SMTP User:     ${smtpUser || "MISSING"}`);
  console.log(`Contact Email: ${contactEmail || "MISSING"}`);
  console.log(`SMTP Pass:     ${process.env.SMTP_PASS ? "Loaded" : "MISSING"}`);
  console.log("==================================================");

  // API Route: Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // SEO Route: robots.txt
  app.get("/robots.txt", (req, res) => {
    res.type("text/plain");
    res.send(`User-agent: *\nAllow: /\nSitemap: https://cblock.in/sitemap.xml\n`);
  });

  // SEO Route: sitemap.xml
  app.get("/sitemap.xml", (req, res) => {
    res.type("application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://cblock.in/</loc>
    <lastmod>2026-07-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://cblock.in/about</loc>
    <lastmod>2026-07-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cblock.in/services</loc>
    <lastmod>2026-07-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cblock.in/contact</loc>
    <lastmod>2026-07-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`);
  });

  // API Route: Real Contact Form Submission (Strict Production Mode)
  app.post("/api/contact", contactRateLimiter, async (req, res): Promise<any> => {
    const { name, email, phone, service, subject, message } = req.body;

    // Server-side strict validation
    if (!name || typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ error: "Full Name is required." });
    }
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "A valid email address is required." });
    }
    if (!phone || typeof phone !== "string" || phone.trim() === "") {
      return res.status(400).json({ error: "Phone Number is required." });
    }
    const phoneRegex = /^[+\d\s\-()]+$/;
    if (!phoneRegex.test(phone.trim())) {
      return res.status(400).json({ error: "Invalid phone number format." });
    }
    if (!service || typeof service !== "string" || service.trim() === "") {
      return res.status(400).json({ error: "Selected Service is required." });
    }
    if (!subject || typeof subject !== "string" || subject.trim() === "") {
      return res.status(400).json({ error: "Subject is required." });
    }

    // Input sanitization against XSS and HTML injection
    const sanitizedName = sanitizeInput(name.trim());
    const sanitizedEmail = sanitizeInput(email.trim());
    const sanitizedPhone = sanitizeInput(phone.trim());
    const sanitizedService = sanitizeInput(service.trim());
    const sanitizedSubject = sanitizeInput(subject.trim());
    const sanitizedMessage = typeof message === "string" ? sanitizeInput(message.trim()) : "";

    // Double check SMTP environment variables are present before proceeding
    const currentHost = process.env.SMTP_HOST;
    const currentPortStr = process.env.SMTP_PORT || "587";
    const currentUser = process.env.SMTP_USER;
    const currentPass = process.env.SMTP_PASS;
    const currentContactEmail = process.env.CONTACT_EMAIL;

    if (!currentHost || !currentUser || !currentPass || !currentContactEmail) {
      console.error("❌ SMTP Parameters missing in environment variables. Real delivery cannot be completed.");
      return res.status(500).json({
        error: "Server SMTP Configuration is incomplete. Live email dispatch cannot proceed."
      });
    }

    const currentPort = parseInt(currentPortStr, 10);
    const transporter = nodemailer.createTransport({
      host: currentHost,
      port: currentPort,
      secure: currentPort === 465,
      auth: {
        user: currentUser,
        pass: currentPass,
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });

    try {
      // 1. SMTP Transporter Connection Verification
      console.log(`Verifying connection to SMTP Host: ${currentHost}:${currentPort}...`);
      await transporter.verify();
      console.log("✓ SMTP verified");

      // 2. Format Body Text & HTML Email
      console.log("✓ Sending email...");
      const formattedDate = new Date().toLocaleString("en-US", { timeZone: "UTC" }) + " UTC";

      const plainTextBody = `------------------------------------------------\n` +
                            `New Website Enquiry\n` +
                            `------------------------------------------------\n` +
                            `Name:             ${sanitizedName}\n` +
                            `Email:            ${sanitizedEmail}\n` +
                            `Phone:            ${sanitizedPhone}\n` +
                            `Selected Service: ${sanitizedService}\n` +
                            `Subject:          ${sanitizedSubject}\n` +
                            `Message:\n${sanitizedMessage || "No message provided."}\n` +
                            `Date:             ${formattedDate}\n` +
                            `------------------------------------------------`;

      const beautifulHtmlEmail = `
        <div style="font-family: 'Inter', system-ui, -apple-system, sans-serif; background-color: #0c0c0c; padding: 40px 20px; color: #f3f4f6; max-width: 600px; margin: 0 auto; border-radius: 16px; border: 1px solid #1f2937;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #7CFF4D; font-size: 28px; font-weight: 800; letter-spacing: -0.5px; margin: 0; font-style: italic;">CBLOCK</h1>
            <p style="color: #9ca3af; font-size: 14px; margin: 5px 0 0 0; text-transform: uppercase; letter-spacing: 1.5px;">Growth Strategy Inquiry</p>
          </div>
          
          <div style="background-color: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 25px; margin-bottom: 25px;">
            <h2 style="color: #ffffff; font-size: 18px; font-weight: 600; margin-top: 0; margin-bottom: 20px; border-bottom: 1px solid #1f2937; padding-bottom: 10px;">Enquiry Specifications</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #9ca3af; font-size: 13px; width: 35%; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Name:</td>
                <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 600;">${sanitizedName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #9ca3af; font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Email:</td>
                <td style="padding: 8px 0; color: #7CFF4D; font-size: 14px; font-weight: 600;"><a href="mailto:${sanitizedEmail}" style="color: #7CFF4D; text-decoration: none;">${sanitizedEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #9ca3af; font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Phone:</td>
                <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 600;">${sanitizedPhone}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #9ca3af; font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Service:</td>
                <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 600;"><span style="background-color: #1f2937; color: #7CFF4D; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${sanitizedService}</span></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #9ca3af; font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Subject:</td>
                <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${sanitizedSubject}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #9ca3af; font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Date:</td>
                <td style="padding: 8px 0; color: #9ca3af; font-size: 14px;">${formattedDate}</td>
              </tr>
            </table>
          </div>
          
          <div style="background-color: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 25px;">
            <h3 style="color: #ffffff; font-size: 14px; font-weight: 600; margin-top: 0; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: #9ca3af;">Customer Message:</h3>
            <p style="color: #d1d5db; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap; background-color: #1f2937; padding: 15px; border-radius: 8px; border-left: 3px solid #7CFF4D;">${sanitizedMessage || "<em>No message provided.</em>"}</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; color: #6b7280; font-size: 11px;">
            <p style="margin: 0;">This inquiry was routed securely through the live CBLOCK Production Gateway.</p>
          </div>
        </div>
      `;

      // 3. Dispatch Live Email
      await transporter.sendMail({
        from: `"CBLOCK Website" <${currentUser}>`,
        to: currentContactEmail,
        replyTo: sanitizedEmail,
        subject: `New Website Enquiry - ${sanitizedSubject}`,
        text: plainTextBody,
        html: beautifulHtmlEmail,
      });

      console.log("✓ Email sent successfully");
      return res.json({ success: true, message: "Your enquiry has been sent successfully." });

    } catch (nodemailerErr: any) {
      logNodemailerError(nodemailerErr);
      return res.status(500).json({
        error: `Email transmission failed: ${nodemailerErr?.message || "Internal error"}`
      });
    }
  });

  // Serve static assets or mount Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
