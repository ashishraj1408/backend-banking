const { text } = require("express");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to email server:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

// Function to send email

const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Banking" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URl: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
  const subject = "Welcome to Backend Banking!";
  const text = `Hello ${name}, \n\n Thank you for registering at Backend Banking.
    We're excited to have you on board!\n\n Best Regards, \n The Backend Banking Team`;
  const html = `<p>Hello ${name},</p><p>Thank you for registering at Backend Banking. We're excited to have you on board!</p> <p>Best Regards, <br> The Backend Banking Team.</p>`;

  await sendEmail(userEmail, subject, text, html);
}

module.exports = { transporter, sendEmail, sendRegistrationEmail };
