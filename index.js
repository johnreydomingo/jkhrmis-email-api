import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();

// ✅ CORS setup (must come before routes)
app.use(cors({
  origin: ["http://localhost:5175", "https://your-production-site.com"], // replace with your deployed frontend later
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: true
}));

// ✅ Allow preflight requests
app.options("*", cors());

app.use(express.json());

// ✅ Root route
app.get("/", (req, res) => {
  res.send("JK HRMIS Email API is running 🚀");
});

// ✅ Send email route
app.post("/send-email", async (req, res) => {
  const { email, name, password } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "johnreydomingo70@gmail.com", // ✅ use env variable later
      pass: "harcefblzpypqmvl" // ⚠️ app password — don't hardcode in production
    }
  });

  const mailOptions = {
    from: '"JK HRMIS" <johnreydomingo70@gmail.com>',
    to: email,
    subject: "Your Login Credentials",
    html: `
      <h2>Welcome, ${name}</h2>
      <p>Your HRMIS account has been created successfully.</p>
      <p><b>Email:</b> ${email}<br><b>Password:</b> ${password}</p>
      <p>Welcome to JK Salazar Corporation!</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Email failed to send" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
