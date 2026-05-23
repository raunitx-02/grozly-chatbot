const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const API_VERSION = 'v21.0';

const baseURL = `https://graph.facebook.com/${API_VERSION}/${PHONE_NUMBER_ID}/messages`;

const axiosInstance = axios.create({
    headers: {
        'Authorization': `Bearer ${ACCESS_TOKEN}`,
        'Content-Type': 'application/json'
    }
});

/**
 * Send a simple text message
 */
async function sendTextMessage(to, text) {
    try {
        const payload = {
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to,
            type: "text",
            text: { preview_url: false, body: text }
        };
        const response = await axiosInstance.post(baseURL, payload);
        return response.data;
    } catch (error) {
        console.error("WhatsApp sendTextMessage error:", error.response?.data || error.message);
        throw error;
    }
}

/**
 * Send a message with interactive buttons
 * buttons: [{ id: "btn1", title: "Button 1" }, ...]
 */
async function sendButtonMessage(to, text, buttons) {
    try {
        const payload = {
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to,
            type: "interactive",
            interactive: {
                type: "button",
                body: { text },
                action: {
                    buttons: buttons.map(btn => ({
                        type: "reply",
                        reply: { id: btn.id, title: btn.title.substring(0, 20) } // max 20 chars
                    }))
                }
            }
        };
        const response = await axiosInstance.post(baseURL, payload);
        return response.data;
    } catch (error) {
        console.error("WhatsApp sendButtonMessage error:", error.response?.data || error.message);
        throw error;
    }
}

/**
 * Send a list message
 * sections: [{ title: "Section Title", rows: [{ id: "row_id", title: "Row Title", description: "Desc" }] }]
 */
async function sendListMessage(to, text, buttonText, sections) {
    try {
        const payload = {
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to,
            type: "interactive",
            interactive: {
                type: "list",
                body: { text },
                action: {
                    button: buttonText.substring(0, 20), // max 20 chars
                    sections: sections
                }
            }
        };
        const response = await axiosInstance.post(baseURL, payload);
        return response.data;
    } catch (error) {
        console.error("WhatsApp sendListMessage error:", error.response?.data || error.message);
        throw error;
    }
}

module.exports = {
    sendTextMessage,
    sendButtonMessage,
    sendListMessage
};
