// Dummy pricing included since it's required for checkout
const catalog = {
    "नमकीन / स्नैक्स": [
        { id: "s1", name: "बिकाजी भुजिया", price: 50 },
        { id: "s2", name: "बिकानेरी भुजिया", price: 50 },
        { id: "s3", name: "आलू भुजिया", price: 40 },
        { id: "s4", name: "मिक्सचर", price: 45 },
        { id: "s5", name: "मूंग दाल", price: 60 },
        { id: "s6", name: "रायता बूंदी", price: 30 },
        { id: "s7", name: "रोस्टेड चना", price: 70 },
        { id: "s8", name: "गुड़", price: 60 }
    ],
    "दालें / अनाज": [
        { id: "d1", name: "मसूर दाल", price: 90 },
        { id: "d2", name: "काली दाल", price: 80 },
        { id: "d3", name: "चना दाल", price: 70 },
        { id: "d4", name: "हरी मूंग दाल", price: 100 },
        { id: "d5", name: "धोई दाल", price: 95 },
        { id: "d6", name: "राजमा चित्रा", price: 120 },
        { id: "d7", name: "राजमा बड़ी", price: 130 },
        { id: "d8", name: "सफेद चना", price: 110 },
        { id: "d9", name: "काबुली चना", price: 140 },
        { id: "d10", name: "मोटे काले चने", price: 85 },
        { id: "d11", name: "लोबिया", price: 90 },
        { id: "d12", name: "मोठ", price: 105 },
        { id: "d13", name: "रवा", price: 40 },
        { id: "d14", name: "बेसन", price: 80 },
        { id: "d15", name: "पोहा", price: 50 },
        { id: "d16", name: "मैकरोनी", price: 45 },
        { id: "d17", name: "सेवइयां", price: 35 },
        { id: "d18", name: "चावल", price: 60 },
        { id: "d19", name: "आटा (आशीर्वाद)", price: 210 }
    ],
    "मसाले / ग्रोसरी": [
        { id: "m1", name: "नमक (टाटा)", price: 25 },
        { id: "m2", name: "काला नमक", price: 30 },
        { id: "m3", name: "लाल मिर्च", price: 80 },
        { id: "m4", name: "काली मिर्च", price: 120 },
        { id: "m5", name: "हल्दी", price: 60 },
        { id: "m6", name: "धनिया", price: 50 },
        { id: "m7", name: "जीरा", price: 90 },
        { id: "m8", name: "राई", price: 40 },
        { id: "m9", name: "मेथी", price: 35 },
        { id: "m10", name: "सौंफ", price: 70 },
        { id: "m11", name: "कलौंजी", price: 45 },
        { id: "m12", name: "एमडीएच मसाले", price: 65 },
        { id: "m13", name: "तेल", price: 150 },
        { id: "m14", name: "अचार", price: 110 },
        { id: "m15", name: "मिक्स अचार", price: 120 },
        { id: "m16", name: "पापड़", price: 55 },
        { id: "m17", name: "सोया चंक्स", price: 45 },
        { id: "m18", name: "ब्राउन शुगर", price: 80 },
        { id: "m19", name: "चीनी", price: 45 },
        { id: "m20", name: "ईनो", price: 10 },
        { id: "m21", name: "रुह अफ़ज़ा", price: 160 }
    ],
    "चाय / पेय पदार्थ": [
        { id: "t1", name: "ताज चाय", price: 130 },
        { id: "t2", name: "मालामी चाय", price: 110 },
        { id: "t3", name: "कोल्ड ड्रिंक्स", price: 40 },
        { id: "t4", name: "सोडा", price: 20 },
        { id: "t5", name: "कॉफी पाउच", price: 5 },
        { id: "t6", name: "पानी की बोतल", price: 20 }
    ],
    "बिस्किट / स्नैक्स": [
        { id: "b1", name: "पतंजलि बिस्किट", price: 20 },
        { id: "b2", name: "मोनाको", price: 15 },
        { id: "b3", name: "फ्रूट नट बिस्किट", price: 30 },
        { id: "b4", name: "आटा मेरी बिस्किट", price: 25 },
        { id: "b5", name: "काजू बिस्किट", price: 35 },
        { id: "b6", name: "नारियल बिस्किट", price: 25 },
        { id: "b7", name: "चोकोनट बिस्किट", price: 40 },
        { id: "b8", name: "रस्क", price: 50 },
        { id: "b9", name: "मखाना", price: 120 }
    ],
    "ड्राई फ्रूट्स": [
        { id: "df1", name: "बादाम", price: 800 },
        { id: "df2", name: "काजू", price: 900 },
        { id: "df3", name: "अखरोट", price: 1200 },
        { id: "df4", name: "किशमिश", price: 300 },
        { id: "df5", name: "पिस्ता", price: 1100 }
    ],
    "डेयरी / बेबी प्रोडक्ट्स": [
        { id: "db1", name: "देसी घी", price: 550 },
        { id: "db2", name: "बेबी दूध की बोतल", price: 150 },
        { id: "db3", name: "एमी डायपर", price: 300 },
        { id: "db4", name: "बेबी वाइप्स", price: 99 }
    ],
    "पर्सनल केयर": [
        { id: "pc1", name: "टूथब्रश", price: 40 },
        { id: "pc2", name: "टूथपेस्ट", price: 85 },
        { id: "pc3", name: "कंघी", price: 20 },
        { id: "pc4", name: "नेल कटर", price: 30 },
        { id: "pc5", name: "मेहंदी", price: 15 },
        { id: "pc6", name: "हेयर कलर (गार्नियर)", price: 160 },
        { id: "pc7", name: "जेल कलर", price: 90 },
        { id: "pc8", name: "फेस वॉश", price: 120 },
        { id: "pc9", name: "शैम्पू", price: 150 },
        { id: "pc10", name: "कंडीशनर", price: 160 },
        { id: "pc11", name: "नारियल तेल", price: 110 },
        { id: "pc12", name: "डाबर तेल", price: 80 },
        { id: "pc13", name: "एन्जो हेयर स्प्रे", price: 250 }
    ],
    "साबुन / हैंडवॉश": [
        { id: "sh1", name: "डव साबुन", price: 60 },
        { id: "sh2", name: "लाइफबॉय साबुन", price: 35 },
        { id: "sh3", name: "डेटॉल साबुन", price: 45 },
        { id: "sh4", name: "संतूर साबुन", price: 40 },
        { id: "sh5", name: "पतंजलि साबुन", price: 30 },
        { id: "sh6", name: "डेटॉल हैंडवॉश", price: 99 },
        { id: "sh7", name: "लाइफबॉय हैंडवॉश", price: 85 }
    ],
    "घरेलू सामान / क्लीनिंग": [
        { id: "cl1", name: "स्क्रबर", price: 15 },
        { id: "cl2", name: "फोम", price: 20 },
        { id: "cl3", name: "सर्फ", price: 120 },
        { id: "cl4", name: "निरमा", price: 90 },
        { id: "cl5", name: "टाइड", price: 110 },
        { id: "cl6", name: "सर्फ एक्सेल", price: 140 },
        { id: "cl7", name: "टाइड लिक्विड", price: 200 },
        { id: "cl8", name: "गॉडरेज फैब", price: 180 },
        { id: "cl9", name: "फिनाइल", price: 70 },
        { id: "cl10", name: "हार्पिक", price: 89 },
        { id: "cl11", name: "सेठिया डिशवॉश", price: 40 },
        { id: "cl12", name: "रूम फ्रेशनर", price: 150 },
        { id: "cl13", name: "मच्छर रिफिल", price: 80 },
        { id: "cl14", name: "अगरबत्ती", price: 30 },
        { id: "cl15", name: "धूप", price: 25 },
        { id: "cl16", name: "फॉयल पेपर", price: 65 },
        { id: "cl17", name: "बटर पेपर", price: 45 },
        { id: "cl18", name: "रोटी पेपर", price: 50 },
        { id: "cl19", name: "टिश्यू पेपर", price: 60 },
        { id: "cl20", name: "ईयरबड्स", price: 30 },
        { id: "cl21", name: "वाइपर", price: 120 },
        { id: "cl22", name: "फूल झाड़ू", price: 80 },
        { id: "cl23", name: "तिल्ले की झाड़ू", price: 90 }
    ],
    "अन्य": [
        { id: "o1", name: "फेविकोल", price: 25 },
        { id: "o2", name: "गिलेट ब्लेड", price: 20 },
        { id: "o3", name: "गार्ड", price: 30 },
        { id: "o4", name: "लाहौरी ज़ायका", price: 40 },
        { id: "o5", name: "मैगी", price: 14 },
        { id: "o6", name: "मैगी फैमिली पैक", price: 60 },
        { id: "o7", name: "मैगी सॉस", price: 110 },
        { id: "o8", name: "कॉफी पाउडर", price: 90 }
    ]
};

/**
 * Returns item details by ID
 */
function getItemById(id) {
    for (const category in catalog) {
        const item = catalog[category].find(i => i.id === id);
        if (item) return item;
    }
    return null;
}

/**
 * Get all categories
 */
function getCategories() {
    return Object.keys(catalog);
}

module.exports = {
    catalog,
    getItemById,
    getCategories
};
