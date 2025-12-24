import nodemailer from 'nodemailer';

export async function sendStockAlert() {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD
        }
    });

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

    await transporter.sendMail(mailOptions);
}