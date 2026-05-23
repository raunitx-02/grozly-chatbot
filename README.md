# 🛒 Grozly WhatsApp Grocery Chatbot

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![WhatsApp API](https://img.shields.io/badge/WhatsApp_API-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-02042B?style=for-the-badge&logo=razorpay&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

**Tags:** `whatsapp-bot`, `grocery-chatbot`, `ecommerce`, `nodejs`, `meta-api`, `razorpay-integration`, `firebase-realtime-database`

A complete Node.js + Express.js backend for the Grozly WhatsApp Chatbot - "Delivery in Minutes". This bot allows users to browse an entire grocery catalog, add items to a cart, and complete payment directly via WhatsApp!
- Interactive WhatsApp menus and buttons (Meta Cloud API v21.0)
- Razorpay Payment Links integration
- Firebase Realtime Database for order management
- Multi-language support (Hindi & English)
- In-memory cart session management

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Copy `.env.example` to `.env` and fill in your credentials.
   ```bash
   cp .env.example .env
   ```

3. **Firebase Authentication:**
   - Create a service account in Firebase Console.
   - Encode the downloaded JSON file to base64.
   - Add it to the `.env` file as `FIREBASE_SERVICE_ACCOUNT_BASE64`.

4. **Run the server:**
   ```bash
   npm start
   ```

## Local Testing with ngrok
Use ngrok to expose your local server:
```bash
ngrok http 3000
```
Update your Meta App Webhook configuration and Razorpay Webhook URL to use the generated ngrok HTTPS URL (`<ngrok-url>/webhook` and `<ngrok-url>/razorpay-webhook`).

## Deployment on Render.com

Follow these steps to deploy on Render:

1. **Push to GitHub**: Push this repository to a GitHub account.
2. **Create Web Service**: Go to [Render Dashboard](https://dashboard.render.com/), click "New" -> "Web Service".
3. **Connect Repo**: Connect your GitHub account and select this repository.
4. **Configuration**:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. **Environment Variables**:
   In the Render setup, click "Advanced" -> "Add Environment Variable" and add all the variables from your `.env` file.
6. **Deploy**: Click "Create Web Service". Render will automatically build and start your application.
7. **Update Webhooks**: Once deployed, update your Meta Developer App and Razorpay Dashboard with the new Render URL (e.g., `https://your-app.onrender.com/webhook`).

## API Endpoints
- `GET /webhook` - Meta Webhook Verification
- `POST /webhook` - Incoming WhatsApp Messages from Meta
- `POST /razorpay-webhook` - Razorpay Payment Success events
