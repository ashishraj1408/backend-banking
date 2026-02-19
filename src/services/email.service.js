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

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
  const subject = 'Transaction Successful!';
  const text = `Hello ${name}, \n\nYour transaction of $${amount} to account ${toAccount} was successful.\n\nBest regards, \n The Backend Ledger Team`;
  const html = `<p>Hello ${name},</p><p>Your transaction of $${amount} to account ${toAccount} was successful.</p><p>Best regards, <br> The Backend Ledger Team</p>`;

  await sendEmail(userEmail,subject, text, html);
}

async function sendTransactionFailureEmail(userEmail, name, amount) {
  const subject = "Transaction Failed";
  const text = `Hello ${name},\n\nWe regret to inform you that your transaction of $${amount} to account ${toAccount} has failed. Please try again later.\n\nBest regards, \n The Backend Ledger Team`;
  const html = `<p>Hello ${name},</p><p>We regret top inform you that your transaction of $${amount} tp account ${toAccount} has failed. Please try again later.</p><p>Best regards, <br>The Backend Ledger team</p>`;
  
  await sendEmail(userEmail, subject, text, html);
}

module.exports = {
  transporter,
  sendEmail,
  sendRegistrationEmail,
  sendTransactionEmail,
  sendTransactionFailureEmail,
};
