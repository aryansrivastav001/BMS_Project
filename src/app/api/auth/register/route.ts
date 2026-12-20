import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/model/user.model";
import { sendConfirmationEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, phoneNumber, class: studentClass, message } = body;

    if (!fullName || !email || !phoneNumber || !studentClass || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    // 1. Optional MongoDB Save
    let dbSaved = false;
    try {
      if (process.env.MONGODB_URL) {
        await connectDB();
        await User.create({
          fullName,
          email,
          phoneNumber,
          class: studentClass,
          message,
        });
        dbSaved = true;
      }
    } catch (dbError) {
      console.error("MongoDB save error (optional):", dbError);
    }

    // 2. Send Emails (To User & To Owner/Admin)
    let emailSent = false;
    try {
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await sendConfirmationEmail({
          to: email,
          fullName,
          phoneNumber,
          studentClass,
          message,
        });
        emailSent = true;
      }
    } catch (emailError) {
      console.error("Email sending error:", emailError);
    }

    return NextResponse.json({
      success: true,
      message: "Form submitted successfully!",
      dbSaved,
      emailSent,
    });
  } catch (error: any) {
    console.error("API error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
