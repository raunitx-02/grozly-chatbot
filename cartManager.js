// In-memory cart manager with auto-expiration

const carts = new Map();
const EXPIRY_TIME_MS = 2 * 60 * 60 * 1000; // 2 hours

/**
 * Get or create a cart for a user.
 * @param {string} phone 
 * @returns {Object} Cart object
 */
function getCart(phone) {
    if (!carts.has(phone)) {
        carts.set(phone, {
            phone,
            items: [],
            total: 0,
            language: "hindi", // Default
            step: "GREETING", // Conversation state
            timestamp: Date.now()
        });
    } else {
        // Update timestamp on interaction
        const cart = carts.get(phone);
        cart.timestamp = Date.now();
    }
    return carts.get(phone);
}

/**
 * Update cart state/step
 */
function updateCartStep(phone, step, additionalData = {}) {
    const cart = getCart(phone);
    cart.step = step;
    Object.assign(cart, additionalData);
    cart.timestamp = Date.now();
    carts.set(phone, cart);
    return cart;
}

/**
 * Add item to cart
 */
function addItem(phone, itemData) {
    const cart = getCart(phone);
    cart.items.push(itemData);
    cart.total += itemData.price;
    cart.timestamp = Date.now();
    carts.set(phone, cart);
    return cart;
}

/**
 * Clear user cart
 */
function clearCart(phone) {
    carts.delete(phone);
}

/**
 * Cleanup idle carts periodically (runs every 15 minutes)
 */
setInterval(() => {
    const now = Date.now();
    for (const [phone, cart] of carts.entries()) {
        if (now - cart.timestamp > EXPIRY_TIME_MS) {
            console.log(`Clearing expired cart for ${phone}`);
            carts.delete(phone);
        }
    }
}, 15 * 60 * 1000);

module.exports = {
    getCart,
    updateCartStep,
    addItem,
    clearCart
};
