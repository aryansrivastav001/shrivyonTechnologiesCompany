import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Contact from "@/model/Contact";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { name, email, phone, message } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // Save to database
    const newContact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    // Send email via Nodemailer if configured
    const emailUser = process.env.EMAIL_USER || process.env.SMTP_USER;
    const emailPass = process.env.EMAIL_PASS || process.env.SMTP_PASS;

    if (emailUser && emailPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.EMAIL_PORT || process.env.SMTP_PORT || 465),
        secure: Number(process.env.EMAIL_PORT || process.env.SMTP_PORT || 465) === 465,
        auth: {
          user: emailUser,
          pass: emailPass,
        },
      });

      // 1. Notification Email to Admin / Owner
      const adminMailOptions = {
        from: emailUser,
        to: process.env.RECEIVER_EMAIL || emailUser,
        subject: `New Contact Form Submission from ${name}`,
        text: `You have a new message from your website contact form:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
            <h2 style="color: #133373;">New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Message:</strong></p>
            <p style="background: #f5f9fc; padding: 10px; border-radius: 5px;">${message}</p>
          </div>
        `,
      };

      await transporter.sendMail(adminMailOptions);

      // 2. Thank You / Acknowledgment Email to the User
      const userMailOptions = {
        from: emailUser,
        to: email,
        subject: `Thank you for contacting Shrivyon Technology!`,
        text: `Hi ${name},\n\nThank you for reaching out to us! We have received your message and will get back to you soon.\n\nBest regards,\nShrivyon Technology`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff;">
            <div style="text-align: center; padding-bottom: 20px; border-bottom: 2px solid #f3f4f6;">
              <h2 style="color: #133373; margin: 0;">Shrivyon Technology</h2>
            </div>
            <div style="padding: 20px 0;">
              <h3 style="color: #0e2246;">Hello ${name},</h3>
              <p style="color: #4b5563; font-size: 16px; line-height: 1.5;">
                Thank you for reaching out to us! We have successfully received your message.
              </p>
              <p style="color: #4b5563; font-size: 16px; line-height: 1.5;">
                Our team will review your inquiry and get back to you shortly.
              </p>
              <div style="background: #f5f9fc; padding: 15px; border-radius: 8px; margin-top: 20px;">
                <p style="margin: 0 0 10px 0; color: #133373; font-weight: bold;">Your Submitted Details:</p>
                <p style="margin: 5px 0; color: #374151;"><strong>Phone:</strong> ${phone}</p>
                <p style="margin: 5px 0; color: #374151;"><strong>Message:</strong> ${message}</p>
              </div>
            </div>
            <div style="text-align: center; padding-top: 20px; border-top: 1px solid #f3f4f6; color: #9ca3af; font-size: 14px;">
              <p style="margin: 0;">© ${new Date().getFullYear()} Shrivyon Technology. All rights reserved.</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(userMailOptions);
    }

    return NextResponse.json(
      { success: true, data: newContact, message: "Message sent successfully!" },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
