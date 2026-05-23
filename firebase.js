const admin = require('firebase-admin');
const dotenv = require('dotenv');
dotenv.config();

let db;

try {
    const databaseURL = process.env.FIREBASE_DATABASE_URL;
    let credential = admin.credential.applicationDefault();

    if (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
        const serviceAccount = JSON.parse(
            Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, 'base64').toString('utf-8')
        );
        credential = admin.credential.cert(serviceAccount);
    }

    admin.initializeApp({
        credential,
        databaseURL
    });

    db = admin.database();
    console.log("Firebase initialized successfully");
} catch (error) {
    console.error("Error initializing Firebase:", error);
}

/**
 * Save order to Firebase
 */
async function saveOrder(orderId, orderData) {
    try {
        if (!db) throw new Error("Database not initialized");
        const ref = db.ref(`grozly_orders/${orderId}`);
        await ref.set({
            ...orderData,
            status: "confirmed"
        });
        return true;
    } catch (error) {
        console.error("Firebase saveOrder error:", error);
        return false;
    }
}

/**
 * Get user's last order
 */
async function getLastOrder(phone) {
    try {
        if (!db) throw new Error("Database not initialized");
        const ref = db.ref("grozly_orders");
        // We fetch orders matching phone and limit to 1
        const snapshot = await ref.orderByChild("phone").equalTo(phone).limitToLast(1).once("value");
        if (snapshot.exists()) {
            const data = snapshot.val();
            const orderId = Object.keys(data)[0];
            return { orderId, ...data[orderId] };
        }
        return null;
    } catch (error) {
        console.error("Firebase getLastOrder error:", error);
        return null;
    }
}

module.exports = {
    saveOrder,
    getLastOrder
};
