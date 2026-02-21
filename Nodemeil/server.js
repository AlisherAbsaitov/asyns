import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

function requireEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing env: ${name}`);
  }

  return value;
}

const PORT = requireEnv("PORT");
const GMAIL_USER = requireEnv("GMAIL_USER");
const GMAIL_PASS = requireEnv("GMAIL_PASS");
const MAIL_FROM = requireEnv("MAIL_FROM");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS,
  },
});


async function sendWithLogging(to, subject, text, html) {
  if (!to || !subject) {
    const err = new Error("to and subject required");
    err.status = 400;
    throw err;
  }

  if (!text && !html) {
    const err = new Error("text or html required");
    err.status = 400;
    throw err;
  }

  try {
    const info = await transporter.sendMail({
      from: MAIL_FROM,
      to,
      subject,
      text,
      html,
    });

    console.log("MessageId:", info.messageId);
    console.log("Accepted:", info.accepted);
    console.log("Rejected:", info.rejected);

    return {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    };
  } catch (error) {
    console.error("MAIL ERROR:", error.message);

    const err = new Error("Gmail auth failed or mail error");
    err.status = 500;
    throw err;
  }
}

const app = express();
app.use(express.json());

app.post("/send-mail", async (req, res) => {
  const { to, subject, text, html } = req.body;

  try {
    const result = await sendWithLogging(to, subject, text, html);

    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({
      error: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
