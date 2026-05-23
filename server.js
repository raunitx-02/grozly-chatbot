const express = require('express');
const crypto = require('crypto');
const dotenv = require('dotenv');
const { handleIncomingMessage } = require('./flowHandler');
const razorpayHelper = require('./razorpay');
const firebaseHelper = require('./firebase');
const { getCart, clearCart } = require('./cartManager');
const whatsapp = require('./whatsapp');

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

// 1. Meta Webhook Verification (GET /webhook)
app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    } else {
        res.sendStatus(400);
    }
});

// 2. Meta Webhook Messages Handling (POST /webhook)
app.post('/webhook', async (req, res) => {
    try {
        const body = req.body;

        // Check if it's a WhatsApp message
        if (body.object) {
            if (body.entry && body.entry[0].changes && body.entry[0].changes[0] && body.entry[0].changes[0].value.messages && body.entry[0].changes[0].value.messages[0]) {
                const message = body.entry[0].changes[0].value.messages[0];
                const phone = message.from; // Contains country code e.g. 91XXXXXXXXXX
                
                console.log(`[INCOMING] Message from ${phone}:`, JSON.stringify(message, null, 2));

                // Acknowledge receipt to Meta immediately to prevent retries
                res.sendStatus(200);

                // Handle business logic asynchronously
                await handleIncomingMessage(phone, message);
            } else {
                res.sendStatus(200);
            }
        } else {
            res.sendStatus(404);
        }
    } catch (error) {
        console.error("Error in Meta Webhook:", error);
        res.sendStatus(500); // Meta will retry on 500, but we ideally acknowledge first
    }
});

// 3. Razorpay Webhook (POST /razorpay-webhook)
app.post('/razorpay-webhook', async (req, res) => {
    try {
        const webhookBody = req.body;
        const webhookSignature = req.headers['x-razorpay-signature'];
        
        // Convert body to string for signature verification
        const bodyStr = JSON.stringify(webhookBody);
        
        // IMPORTANT: Set this secret in Razorpay Dashboard and env
        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_KEY_SECRET;
        
        const isValid = razorpayHelper.verifyWebhookSignature(bodyStr, webhookSignature, webhookSecret);
        
        if (isValid) {
            console.log("Razorpay Webhook Signature Verified.");
            
            // Handle Payment Success Event
            if (webhookBody.event === 'payment_link.paid' || webhookBody.event === 'payment.captured') {
                const paymentEntity = webhookBody.payload.payment_link ? webhookBody.payload.payment_link.entity : webhookBody.payload.payment.entity;
                const phone = paymentEntity.customer.contact.replace('+', ''); // Format: 91XXXXXXXXXX
                const amountPaid = paymentEntity.amount / 100; // back to INR
                const orderId = paymentEntity.id;

                const cart = getCart(phone);
                
                if (cart && cart.items.length > 0) {
                    // Save to Firebase
                    const orderData = {
                        phone,
                        items: cart.items,
                        total: amountPaid,
                        address: cart.address || 'N/A',
                        timestamp: Date.now()
                    };
                    
                    await firebaseHelper.saveOrder(orderId, orderData);

                    // Send Confirmation Message
                    const msg = `✅ *Payment Successful!*\n\n🎉 *Thank you for ordering from Grozly!*\n\n📦 *Order Details:*\n🆔 Order ID: #${orderId}\n💰 Amount Paid: ₹${amountPaid}\n📍 Delivery: ${cart.address}\n⏱️ Estimated Delivery: *15 मिनट में*\n\n🛵 हमारा delivery partner जल्द आपके पास पहुँचेगा!\n\n📞 Help के लिए: 9518472191\n\n_Grozly - Delivery in Minutes_ 🚀`;
                    
                    await whatsapp.sendTextMessage(phone, msg);
                    
                    // Clear user cart after successful order
                    clearCart(phone);
                }
            }
            res.status(200).send('OK');
        } else {
            console.error("Invalid Razorpay Webhook Signature");
            res.status(400).send('Invalid Signature');
        }
    } catch (error) {
        console.error("Error in Razorpay Webhook:", error);
        res.status(500).send('Internal Server Error');
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Grozly Bot Server listening on port ${PORT}`);
});
