const nodemailer = require("nodemailer");

// Create a transporter with SMTP server settings
const transporter = nodemailer.createTransport({
  host: "localhost",
  port: 1025,
  secure: false, // TLS
  tls: {
    // Do not fail on invalid certs
    rejectUnauthorized: false,
  },
});

// Send email
const mailOptions = {
  from: "your-email@localhost",
  to: "recipient@example.com",
  subject: "Test Email",
  text: "This is a test email sent from localhost.",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Error:", error);
  } else {
    console.log("Email sent:", info.response);
  }
});
