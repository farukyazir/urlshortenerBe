
import { BrevoClient } from "@getbrevo/brevo";
import dotenv from "dotenv";

dotenv.config();

const client = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

// Common sender details
const sender = {
  name: "LinkShort",
  email: process.env.BREVO_SENDER_EMAIL,
};

export const sendResetEmail = async (email, token) => {
  try {
    const resetLink = `https://urlshortenfe.netlify.app/resetpassword/${token}`;

    const response =
      await client.transactionalEmails.sendTransacEmail({
        sender,
        to: [{ email }],
        subject: "Reset Your Password",

        htmlContent: `
          <div style="font-family: Arial; padding: 20px;">
            <h2>Password Reset Request</h2>

            <p>You requested to reset your password.</p>

            <p>Click below to create a new password:</p>

            <a href="${resetLink}"
              style="background:#123B3A;
              color:white;
              padding:12px 20px;
              text-decoration:none;
              border-radius:6px;
              display:inline-block;">
              Reset Password
            </a>

            <p>This link will expire soon.</p>

            <p>If you did not request this, please ignore this email.</p>
          </div>
        `,
      });

    console.log("Reset email sent:", response);
    return response;

  } catch (error) {
    console.log("Reset email error:", error);
    throw error;
  }
};



export const sendWelcomeEmail = async (email, name) => {
  try {
    const response =
      await client.transactionalEmails.sendTransacEmail({
        sender,
        to: [{ email }],
        subject: "Welcome to My MERN App!",

        htmlContent: `
          <div style="font-family: Arial; padding: 20px;">
            <h2>Welcome ${name}!</h2>

            <p>Your registration was successful.</p>

            <p>Thank you for joining us.</p>

            <p>You can now log in and start using your account.</p>

            <a href="http://localhost:5173/login"
              style="background:#123B3A;
              color:white;
              padding:12px 20px;
              text-decoration:none;
              border-radius:6px;
              display:inline-block;">
              Login Now
            </a>

            <p>Thank you,<br>My MERN App Team</p>
          </div>
        `,
      });

    console.log("Welcome email sent:", response);
    return response;

  } catch (error) {
    console.log("Welcome email error:", error);
    throw error;
  }
};


// 3. Password Changed Confirmation Email
export const sendPasswordChangedEmail = async (email, name) => {
  try {
    const response =
      await client.transactionalEmails.sendTransacEmail({
        sender,
        to: [{ email }],
        subject: "Your Password Has Been Changed",

        htmlContent: `
          <div style="font-family: Arial; padding: 20px;">
            <h2>Password Changed Successfully</h2>

            <p>Hello ${name || "User"},</p>

            <p>Your account password has been changed successfully.</p>

            <p>If you did not make this change, please contact support immediately.</p>

            <a href="http://localhost:5173/login"
              style="background:#123B3A;
              color:white;
              padding:12px 20px;
              text-decoration:none;
              border-radius:6px;
              display:inline-block;">
              Login to Your Account
            </a>

            <p>Thank you,<br>My MERN App Team</p>
          </div>
        `,
      });

    console.log("Password changed email sent:", response);
    return response;

  } catch (error) {
    console.log("Password changed email error:", error);
    throw error;
  }
};
