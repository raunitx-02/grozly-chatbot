const Razorpay = require('razorpay');
const crypto = require('crypto');
const dotenv = require('dotenv');
dotenv.config();

const razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * Generate Razorpay Payment Link
 * amount: Amount in INR (will be converted to paise)
 */
async function createPaymentLink(phone, amount, description) {
    try {
        const expireBy = Math.floor(Date.now() / 1000) + (30 * 60); // 30 mins from now
        
        const payload = {
            amount: Math.round(amount * 100), // convert to paise
            currency: "INR",
            accept_partial: false,
            description: description,
            customer: {
                name: "Grozly Customer",
                contact: phone
            },
            notify: {
                sms: false,
                email: false
            },
            reminder_enable: false,
            expire_by: expireBy
        };

        const paymentLink = await razorpayInstance.paymentLink.create(payload);
        return paymentLink;
    } catch (error) {
        console.error("Razorpay createPaymentLink error:", error);
        throw error;
    }
}

/**
 * Verify Webhook Signature
 */
function verifyWebhookSignature(body, signature, secret) {
    try {
        const expectedSignature = crypto.createHmac('sha256', secret)
                                        .update(body)
                                        .digest('hex');
        return expectedSignature === signature;
    } catch (error) {
        console.error("Razorpay verifyWebhookSignature error:", error);
        return false;
    }
}

module.exports = {
    createPaymentLink,
    verifyWebhookSignature
};
