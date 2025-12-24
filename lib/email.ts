// TODO: Import nodemailer
import nodemailer from 'nodemailer';

export async function sendStockAlert() {
    // TODO: Create email transporter
    //   - Configure with your email service (Gmail, etc.)
    //   - Use credentials from environment variables
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD
        }
    });

    // TODO: Define email options
    //   - from: your email
    //   - to: where to receive alerts
    //   - subject: something attention-grabbing
    //   - html: formatted message with link to product
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.ALERT_EMAIL,
        subject: 'GBA Everdrive Pro is Back in Stock!',
        html: `
            <h1>GBA Everdrive Pro is Now In Stock!</h1>
            <p>The GBA Everdrive Pro has just come back in stock. Hurry up and grab yours before it's gone again!</p>
            <a href="https://krikzz.com/our-products/cartridges/everdrive-gba-pro.html">Buy Now</a>
        `
    };

    // TODO: Send the email using transporter
    await transporter.sendMail(mailOptions);
}