const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

const sendOrderConfirmation = (toEmail, order) => {
  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: toEmail,
    subject: 'Order Confirmation - PizzaExpress',
    text: `Hi ${order.customerName}, your order of Rs. ${order.totalAmount} has been received!`
  });
};

module.exports = sendOrderConfirmation;