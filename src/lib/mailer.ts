import nodemailer from "nodemailer";

interface EmailOptions {
  to: string;
  fullName: string;
  phoneNumber?: string;
  studentClass?: string;
  message?: string;
}

export async function sendConfirmationEmail({
  to,
  fullName,
  phoneNumber,
  studentClass,
  message,
}: EmailOptions) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("Email credentials not found in environment variables.");
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // 1. Email to the User (Confirmation)
  const userMailOptions = {
    from: `"BMS School" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: `Thank you for contacting BMS School`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #e1e1e1; border-radius: 8px;">
        <h2 style="color: #8B0000; margin-bottom: 10px;">Hello ${fullName},</h2>
        <p style="font-size: 16px; line-height: 1.5;">
          Thank you for reaching out to <strong>BMS School</strong>! We have successfully received your inquiry for <strong>Class ${
            studentClass || "N/A"
          }</strong>.
        </p>
        <p style="font-size: 15px; line-height: 1.5;">
          Our admissions/support team will review your message and get back to you shortly.
        </p>
        <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #8B0000; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0 0 8px 0; font-size: 14px; color: #555;"><strong>Your Submitted Message:</strong></p>
          <p style="margin: 0; font-size: 14px; color: #333; font-style: italic;">"${
            message || ""
          }"</p>
        </div>
        <p style="margin-top: 30px; font-size: 15px;">Best regards,</p>
        <p style="margin: 5px 0 0 0; font-size: 16px; font-weight: bold; color: #8B0000;">BMS School Team</p>
      </div>
    `,
  };

  // 2. Email to the Owner/Admin (`EMAIL_USER`)
  const ownerMailOptions = {
    from: `"BMS School Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    subject: `New Contact Inquiry from ${fullName} (Class ${studentClass || "N/A"})`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #e1e1e1; border-radius: 8px;">
        <h2 style="color: #8B0000; margin-bottom: 10px;">New Inquiry Received</h2>
        <p>You have received a new message from your school contact form:</p>
        <ul style="list-style: none; padding: 0; font-size: 15px; line-height: 1.6;">
          <li><strong>Full Name:</strong> ${fullName}</li>
          <li><strong>Email:</strong> ${to}</li>
          <li><strong>Phone Number:</strong> ${phoneNumber || "N/A"}</li>
          <li><strong>Class:</strong> ${studentClass || "N/A"}</li>
        </ul>
        <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #8B0000; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0 0 8px 0; font-size: 14px; color: #555;"><strong>Message:</strong></p>
          <p style="margin: 0; font-size: 14px; color: #333;">"${message || ""}"</p>
        </div>
        <p style="margin-top: 20px; font-size: 13px; color: #777;">BMS School Automated Notification System</p>
      </div>
    `,
  };

  await Promise.all([
    transporter.sendMail(userMailOptions),
    transporter.sendMail(ownerMailOptions),
  ]);

  return true;
}
