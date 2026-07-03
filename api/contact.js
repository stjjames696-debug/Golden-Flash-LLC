const nodemailer = require("nodemailer");

const MAIL_TO = process.env.MAIL_TO || "admin@goldenflash.tech";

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

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed." });
  }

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

    await transporter.sendMail({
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

    return res.status(200).json({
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
