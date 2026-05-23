const { getCart, updateCartStep, addItem, clearCart } = require('./cartManager');
const { catalog, getItemById, getCategories } = require('./products');
const whatsapp = require('./whatsapp');
const razorpay = require('./razorpay');
const { getLastOrder } = require('./firebase');

const langStrings = {
    hindi: {
        welcome: "🛒 *Grozly में आपका स्वागत है!*\n_Delivery in Minutes_ 🚀\n\nPlease choose your language:\n1️⃣ हिंदी\n2️⃣ English",
        help: "🆘 *Grozly Help*\n\n📞 Call/WhatsApp: 9518472191\n📍 Location: Fatehabad\n⏰ Timing: 8AM - 10PM\n\n_Type 'Hi' to start shopping again_",
        cancel: "❌ आपका cart clear हो गया। फिर से order करने के लिए 'Hi' टाइप करें।",
        fallback: "🤔 माफ़ करें, मैं समझ नहीं पाया।\n\n_'Hi' type करें_ नया order शुरू करने के लिए\n_'Help' type करें_ support के लिए",
        menuText: "यहाँ हमारा मेनू है। कृपया एक केटेगरी चुनें:",
        menuBtn: "📋 Categories देखें",
        qtyText: "आप *{item}* कितनी quantity चाहते हैं? (e.g. 1, 2, 500g, 1kg)",
        cartView: "🧾 *आपका Cart:*\n{items}\n\n💰 *Total: ₹{total}*",
        askAddress: "📍 अपना *delivery address* भेजें\n(सिर्फ फतेहाबाद शहर में delivery उपलब्ध है)",
        payment: "💳 *Payment करें*\n\n🧾 Order Total: ₹{total}\n📍 Address: {address}\n\n👇 नीचे link पर click करके payment करें:\n🔗 {link}\n\n⏰ यह link 30 मिनट में expire हो जाएगी",
        added: "✅ {item} cart में जुड़ गया है।",
        noOrder: "आपका कोई पिछला order नहीं मिला।",
        orderStatus: "📦 *Last Order Details:*\n🆔 ID: #{id}\n💰 Total: ₹{total}\n📍 Address: {address}\n📋 Status: {status}"
    },
    english: {
        welcome: "🛒 *Welcome to Grozly!*\n_Delivery in Minutes_ 🚀\n\nPlease choose your language:\n1️⃣ हिंदी\n2️⃣ English",
        help: "🆘 *Grozly Help*\n\n📞 Call/WhatsApp: 9518472191\n📍 Location: Fatehabad\n⏰ Timing: 8AM - 10PM\n\n_Type 'Hi' to start shopping again_",
        cancel: "❌ Your cart has been cleared. Type 'Hi' to order again.",
        fallback: "🤔 Sorry, I didn't understand that.\n\n_Type 'Hi'_ to start a new order\n_Type 'Help'_ for support",
        menuText: "Here is our menu. Please select a category:",
        menuBtn: "📋 View Categories",
        qtyText: "What quantity of *{item}* do you want? (e.g. 1, 2, 500g, 1kg)",
        cartView: "🧾 *Your Cart:*\n{items}\n\n💰 *Total: ₹{total}*",
        askAddress: "📍 Please send your *delivery address*\n(Delivery available only in Fatehabad city)",
        payment: "💳 *Make Payment*\n\n🧾 Order Total: ₹{total}\n📍 Address: {address}\n\n👇 Click the link below to pay:\n🔗 {link}\n\n⏰ This link expires in 30 minutes",
        added: "✅ {item} added to cart.",
        noOrder: "No previous orders found.",
        orderStatus: "📦 *Last Order Details:*\n🆔 ID: #{id}\n💰 Total: ₹{total}\n📍 Address: {address}\n📋 Status: {status}"
    }
};

/**
 * Main function to handle incoming messages
 */
async function handleIncomingMessage(phone, message) {
    const textMsg = message.text?.body?.toLowerCase().trim() || "";
    const listReplyId = message.interactive?.list_reply?.id;
    const buttonReplyId = message.interactive?.button_reply?.id;
    
    // Global Commands
    if (["help", "मदद", "support"].includes(textMsg)) {
        const cart = getCart(phone);
        await whatsapp.sendTextMessage(phone, langStrings[cart.language].help);
        return;
    }
    if (["cancel", "रद्द करें"].includes(textMsg)) {
        const cart = getCart(phone);
        await whatsapp.sendTextMessage(phone, langStrings[cart.language].cancel);
        clearCart(phone);
        return;
    }
    if (["order status", "मेरा order"].includes(textMsg)) {
        const cart = getCart(phone);
        const order = await getLastOrder(phone);
        if (order) {
            let msg = langStrings[cart.language].orderStatus
                .replace("{id}", order.orderId)
                .replace("{total}", order.total)
                .replace("{address}", order.address)
                .replace("{status}", order.status);
            await whatsapp.sendTextMessage(phone, msg);
        } else {
            await whatsapp.sendTextMessage(phone, langStrings[cart.language].noOrder);
        }
        return;
    }
    if (["hi", "hello", "hii", "hey", "namaste"].includes(textMsg)) {
        clearCart(phone);
        const cart = getCart(phone);
        await whatsapp.sendTextMessage(phone, langStrings[cart.language].welcome);
        return;
    }

    const cart = getCart(phone);
    const lang = cart.language;
    const t = langStrings[lang];

    try {
        switch (cart.step) {
            case "GREETING":
                if (textMsg === "1" || textMsg === "hindi") {
                    updateCartStep(phone, "MENU", { language: "hindi" });
                    await sendCategories(phone, "hindi");
                } else if (textMsg === "2" || textMsg === "english") {
                    updateCartStep(phone, "MENU", { language: "english" });
                    await sendCategories(phone, "english");
                } else {
                    await whatsapp.sendTextMessage(phone, t.welcome);
                }
                break;
            
            case "MENU":
                // Category selected
                if (listReplyId && listReplyId.startsWith("cat_")) {
                    const categoryIndex = parseInt(listReplyId.split("_")[1]);
                    const categories = getCategories();
                    if (categoryIndex >= 0 && categoryIndex < categories.length) {
                        const categoryName = categories[categoryIndex];
                        updateCartStep(phone, "ITEMS", { currentCategory: categoryName });
                        await sendItems(phone, categoryName, lang);
                    }
                } else {
                    await sendCategories(phone, lang);
                }
                break;

            case "ITEMS":
                // Item selected
                if (listReplyId && listReplyId.startsWith("item_")) {
                    const itemId = listReplyId.split("_")[1];
                    const item = getItemById(itemId);
                    if (item) {
                        updateCartStep(phone, "QUANTITY", { selectedItem: item });
                        await whatsapp.sendTextMessage(phone, t.qtyText.replace("{item}", item.name));
                    }
                } else if (textMsg === "categories") {
                    updateCartStep(phone, "MENU");
                    await sendCategories(phone, lang);
                } else {
                    await whatsapp.sendTextMessage(phone, t.fallback);
                }
                break;

            case "QUANTITY":
                if (textMsg) {
                    const selectedItem = cart.selectedItem;
                    addItem(phone, {
                        id: selectedItem.id,
                        name: selectedItem.name,
                        qty: textMsg,
                        price: selectedItem.price
                    });
                    
                    updateCartStep(phone, "CART_ACTION");
                    
                    const addedMsg = t.added.replace("{item}", `${selectedItem.name} (${textMsg})`);
                    const cartSummary = await generateCartSummary(cart, lang);
                    
                    await whatsapp.sendButtonMessage(phone, `${addedMsg}\n\n${cartSummary}`, [
                        { id: "add_more", title: lang === "hindi" ? "➕ और items जोड़ें" : "➕ Add more items" },
                        { id: "view_cart", title: lang === "hindi" ? "🛒 Cart देखें" : "🛒 View Cart" },
                        { id: "checkout", title: lang === "hindi" ? "✅ Order करें" : "✅ Checkout" }
                    ]);
                }
                break;

            case "CART_ACTION":
                if (buttonReplyId === "add_more") {
                    updateCartStep(phone, "MENU");
                    await sendCategories(phone, lang);
                } else if (buttonReplyId === "view_cart" || textMsg === "cart देखें" || textMsg === "view cart") {
                    const cartSummary = await generateCartSummary(cart, lang);
                    await whatsapp.sendButtonMessage(phone, cartSummary, [
                        { id: "add_more", title: lang === "hindi" ? "✏️ Edit Cart" : "✏️ Edit Cart" },
                        { id: "checkout", title: lang === "hindi" ? "✅ Checkout करें" : "✅ Checkout" }
                    ]);
                } else if (buttonReplyId === "checkout" || textMsg === "order करें" || textMsg === "checkout") {
                    if (cart.items.length === 0) {
                        await whatsapp.sendTextMessage(phone, lang === "hindi" ? "आपका Cart खाली है।" : "Your Cart is empty.");
                        updateCartStep(phone, "MENU");
                        await sendCategories(phone, lang);
                    } else {
                        updateCartStep(phone, "ADDRESS");
                        await whatsapp.sendTextMessage(phone, t.askAddress);
                    }
                } else {
                    await whatsapp.sendTextMessage(phone, t.fallback);
                }
                break;

            case "ADDRESS":
                if (textMsg) {
                    updateCartStep(phone, "PAYMENT", { address: message.text.body }); // Store actual text body
                    
                    const finalCart = getCart(phone);
                    const desc = `Grozly Order - ${phone}`;
                    
                    // Create Razorpay Link
                    const paymentLink = await razorpay.createPaymentLink(phone, finalCart.total, desc);
                    
                    // Store link id for verification later
                    updateCartStep(phone, "PAYMENT_PENDING", { paymentLinkId: paymentLink.id });
                    
                    const payMsg = t.payment
                        .replace("{total}", finalCart.total)
                        .replace("{address}", finalCart.address)
                        .replace("{link}", paymentLink.short_url);
                        
                    await whatsapp.sendTextMessage(phone, payMsg);
                }
                break;

            case "PAYMENT_PENDING":
                await whatsapp.sendTextMessage(phone, lang === "hindi" ? "कृपया ऊपर दी गई link से payment पूरी करें।" : "Please complete the payment using the link above.");
                break;

            default:
                await whatsapp.sendTextMessage(phone, t.fallback);
                break;
        }
    } catch (error) {
        console.error("Error in flowHandler:", error);
        await whatsapp.sendTextMessage(phone, "An error occurred. Please try again.");
    }
}

/**
 * Helper to send categories as a list message
 * Note: WhatsApp list sections can have max 10 rows. We list top 10 categories.
 */
async function sendCategories(phone, lang) {
    const t = langStrings[lang];
    const categories = getCategories();
    
    // API allows up to 10 items in a section, so we slice to 10 if there are more
    const rows = categories.slice(0, 10).map((cat, idx) => ({
        id: `cat_${idx}`,
        title: cat.substring(0, 24),
        description: "Tap to view items"
    }));

    const sections = [
        {
            title: "Menu Categories",
            rows: rows
        }
    ];

    await whatsapp.sendListMessage(phone, t.menuText, t.menuBtn, sections);
}

/**
 * Helper to send items of a category
 */
async function sendItems(phone, categoryName, lang) {
    const items = catalog[categoryName] || [];
    if (items.length === 0) return;

    // WhatsApp list limits to 10 rows per section. If a category has more, we slice to 10.
    const rows = items.slice(0, 10).map(item => ({
        id: `item_${item.id}`,
        title: item.name.substring(0, 24),
        description: `₹${item.price}`
    }));

    const sections = [
        {
            title: categoryName.substring(0, 24),
            rows: rows
        }
    ];

    await whatsapp.sendListMessage(
        phone, 
        lang === "hindi" ? `*${categoryName}* के items:` : `Items for *${categoryName}*:`, 
        "Items देखें", 
        sections
    );

    // If there are more than 10 items, we can send a text message for the rest, 
    // but sticking to standard list limits for simplicity and compliance.
}

/**
 * Helper to generate cart text
 */
async function generateCartSummary(cart, lang) {
    const t = langStrings[lang];
    const itemsText = cart.items.map(i => `▪ ${i.name} x ${i.qty} - ₹${i.price}`).join('\n');
    return t.cartView
        .replace("{items}", itemsText)
        .replace("{total}", cart.total);
}

module.exports = {
    handleIncomingMessage
};
