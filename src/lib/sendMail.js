import nodemailer from "nodemailer";

export const userEmailVerificationMail = async (to, subject, html) => {
    return 1;
    if (
        !process.env.SMTP_HOST ||
        !process.env.SMTP_USER ||
        !process.env.SMTP_PASS ||
        !process.env.SMTP_PORT
    ) {
        throw new Error("SMTP_NOT_CONFIGURED");
    }

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });

    try {
        await transporter.sendMail({
            from: process.env.SMTP_FROM,
            to,
            subject,
            html
        });
    } catch (err) {
        console.error("Mail Error:", err);
        throw new Error("EMAIL_SEND_FAILED");
    }
};