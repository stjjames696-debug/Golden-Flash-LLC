require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 5000;
const MAIL_TO = process.env.MAIL_TO || "admin@goldenflash.tech";
const SITE_URL = process.env.SITE_URL || "https://goldenflash.tech";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const getTransporter = () => {
  if (process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.goldenflash.tech",
      port: parseInt(process.env.SMTP_PORT || "587", 10),
      secure: false,
      auth: {
        user: process.env.SMTP_USER || MAIL_TO,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  return nodemailer.createTransport({ jsonTransport: true });
};

const handleContact = async (req, res) => {
  const name = (req.body.name || req.body.Name || "").trim();
  const email = (req.body.email || req.body.Email || "").trim();
  const message = (req.body.message || req.body.Message || "").trim();

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: "Name, email, and message are required.",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: "Invalid email address.",
    });
  }

  try {
    const transporter = getTransporter();
    const mailFrom =
      process.env.MAIL_FROM ||
      `"GoldenFlash LLC" <${process.env.SMTP_USER || MAIL_TO}>`;

    const info = await transporter.sendMail({
      from: mailFrom,
      to: MAIL_TO,
      replyTo: email,
      subject: `New contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong></p>
             <p>${message.replace(/\n/g, "<br>")}</p>`,
    });

    if (!process.env.SMTP_PASS) {
      console.log("Contact submission received (configure SMTP_PASS to send real email):");
      console.log({ name, email, message });
      console.log("Payload:", info.message);
    }

    return res.json({
      success: true,
      message: "Thank you! Your message has been sent.",
    });
  } catch (err) {
    console.error("Contact email error:", err);
    return res.status(500).json({
      success: false,
      error: "Failed to send message. Please try again later.",
    });
  }
};

app.get("/api/health", (req, res) => {
  res.json({ ok: true, mailTo: MAIL_TO, site: SITE_URL });
});

app.post("/api/contact", handleContact);
app.post("/contact", handleContact);

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
  console.log(`Contact emails will be sent to: ${MAIL_TO}`);
});
