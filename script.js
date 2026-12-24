// Service Details Data (English + Hindi)
const SERVICES_DATA = {
  flex: {
    catEn: "Commercial & Shop Branding",
    catHi: "कमर्शियल और शॉप ब्रांडिंग",
    titleEn: "Flex Banners & Hoardings",
    titleHi: "फ्लेक्स बैनर और होर्डिंग",
    descEn: "High-resolution outdoor and indoor flex banners with vibrant colors, weather-resistant quality, and custom sizes for shops, events, and promotions.",
    descHi: "दुकानों, इवेंट्स और प्रचार के लिए शानदार कलर और मजबूत क्वालिटी में हाई-रेज़ोल्यूशन फ्लेक्स बैनर व होर्डिंग।",
    itemsEn: ["Normal & Star Flex Printing", "Shop Front Banners & Hoardings", "Event & Political Banners", "Custom Design + Fast Finishing"],
    itemsHi: ["नॉर्मल और स्टार फ्लेक्स प्रिंटिंग", "शॉप फ्रंट बैनर और होर्डिंग", "इवेंट और प्रचार बैनर", "कस्टम डिज़ाइन और तेज़ फिनिशिंग"]
  },
  glowsign: {
    catEn: "Commercial & Shop Branding",
    catHi: "कमर्शियल और शॉप ब्रांडिंग",
    titleEn: "Illuminated Glow-Sign Boards",
    titleHi: "ग्लो-साइन बोर्ड",
    descEn: "Eye-catching backlit LED and glow-sign boards designed to make your shop stand out clearly day and night.",
    descHi: "दिन और रात दोनों समय आपकी दुकान को आकर्षक दिखाने वाले चमकदार एलईडी और ग्लो-साइन बोर्ड।",
    itemsEn: ["Backlit LED Glow-Sign Boards", "Weatherproof Outdoor Frames", "Vibrant Night Visibility", "Custom Sizing for Any Shopfront"],
    itemsHi: ["बैकलिट एलईडी ग्लो-साइन बोर्ड", "मजबूत आउटडोर फ्रेम", "रात में साफ और चमकदार लुक", "हर दुकान के साइज़ में उपलब्ध"]
  },
  vinyl: {
    catEn: "Commercial & Shop Branding",
    catHi: "कमर्शियल और शॉप ब्रांडिंग",
    titleEn: "Vinyl Prints",
    titleHi: "विनाइल प्रिंट",
    descEn: "Smooth, durable adhesive vinyl prints ideal for glass branding, wall graphics, vehicle stickers, and product labeling.",
    descHi: "ग्लास ब्रांडिंग, वॉल ग्राफिक्स, गाड़ियों के स्टिकर और प्रोडक्ट लेबल के लिए टिकाऊ विनाइल प्रिंट।",
    itemsEn: ["Glossy & Matte Vinyl", "Glass & Wall Branding Stickers", "Sunboard / Foam Sheet Mounting", "Waterproof Color Output"],
    itemsHi: ["ग्लॉसी और मैट विनाइल", "ग्लास व वॉल ब्रांडिंग स्टिकर", "सनबोर्ड माउंटिंग", "वाटरप्रूफ कलर प्रिंट"]
  },
  oneway: {
    catEn: "Commercial & Shop Branding",
    catHi: "कमर्शियल और शॉप ब्रांडिंग",
    titleEn: "One-Way Vision Prints",
    titleHi: "वन-वे विज़न प्रिंट",
    descEn: "Perforated glass film prints that display sharp branding from outside while keeping the inside view clear for staff and customers.",
    descHi: "दुकान या ऑफिस के कांच पर लगाने वाली विशेष फिल्म — बाहर से आपका विज्ञापन दिखे और अंदर से बाहर का दृश्य साफ रहे।",
    itemsEn: ["Shop & Office Glass Branding", "Privacy with Clear Inside View", "Sun Glare Reduction", "Neat Installation Support"],
    itemsHi: ["शॉप और ऑफिस ग्लास ब्रांडिंग", "प्राइवेसी के साथ साफ दृश्य", "धूप की चमक से बचाव", "साफ-सुथरी फिनिशिंग"]
  },
  wedding: {
    catEn: "Personal & Event Printing",
    catHi: "पर्सनल और इवेंट प्रिंटिंग",
    titleEn: "Custom Wedding Invitation Cards",
    titleHi: "कस्टम शादी कार्ड",
    descEn: "Elegant traditional and modern wedding invitation cards with custom layouts, crisp typography, and neat envelope finishing.",
    descHi: "शादी, सगाई और खास समारोहों के लिए सुंदर, पारंपरिक और मॉडर्न कस्टम इनविटेशन कार्ड।",
    itemsEn: ["Traditional & Modern Shaadi Cards", "Custom Hindi/English Matter Design", "Bulk Order Discounts", "Fast Turnaround"],
    itemsHi: ["पारंपरिक व मॉडर्न शादी कार्ड", "हिंदी/अंग्रेज़ी मैटर डिज़ाइन", "बल्क ऑर्डर पर बेस्ट रेट", "समय पर डिलीवरी"]
  },
  frames: {
    catEn: "Personal & Event Printing",
    catHi: "पर्सनल और इवेंट प्रिंटिंग",
    titleEn: "Photo Frames",
    titleHi: "फोटो फ्रेम",
    descEn: "Turn your favorite memories into crisp wall-ready framed prints for homes, offices, and special gifts.",
    descHi: "अपनी यादगार तस्वीरों को घर, ऑफिस या गिफ्ट के लिए खूबसूरत फोटो फ्रेम में तैयार करवाएं।",
    itemsEn: ["Multiple Frame Sizes & Borders", "Sharp Color-Corrected Photo Prints", "Ready-to-Hang Finishing", "Gift Packing Friendly"],
    itemsHi: ["कई साइज़ और फ्रेम बॉर्डर", "क्लियर और ब्राइट फोटो प्रिंट", "वॉल-रेडी फिनिशिंग", "गिफ्ट देने के लिए बेस्ट"]
  },
  gifts: {
    catEn: "Personal & Event Printing",
    catHi: "पर्सनल और इवेंट प्रिंटिंग",
    titleEn: "Personalized Gifts",
    titleHi: "पर्सनलाइज्ड गिफ्ट्स",
    descEn: "Unique customized gifts with photos, names, and special messages for birthdays, anniversaries, and corporate events.",
    descHi: "जन्मदिन, सालगिरह और खास मौकों के लिए फोटो और नाम वाले कस्टमाइज्ड गिफ्ट आइटम्स।",
    itemsEn: ["Photo Printed Gifts", "Name & Message Customization", "Birthday & Anniversary Specials", "Single & Bulk Orders"],
    itemsHi: ["फोटो प्रिंटेड गिफ्ट्स", "नाम और मैसेज कस्टमाइजेशन", "बर्थडे और एनिवर्सरी स्पेशल", "सिंगल और बल्क ऑर्डर"]
  },
  visiting: {
    catEn: "Corporate & Office Essentials",
    catHi: "कॉर्पोरेट और ऑफिस ज़रूरतें",
    titleEn: "Visiting Cards",
    titleHi: "विजिटिंग कार्ड",
    descEn: "Professional single-sided and double-sided business cards printed on quality cardstock to make a lasting first impression.",
    descHi: "बेहतरीन पेपर और साफ डिज़ाइन में सिंगल या डबल साइडेड प्रोफेशनल विजिटिंग कार्ड।",
    itemsEn: ["Single & Double-Sided Printing", "Matte / Glossy Finish Options", "Custom Business Card Design", "Fast Bulk Printing"],
    itemsHi: ["सिंगल व डबल साइडेड प्रिंटिंग", "मैट व ग्लॉसी फिनिश", "कस्टम बिज़नेस कार्ड डिज़ाइन", "तेज़ बल्क प्रिंटिंग"]
  },
  idcard: {
    catEn: "Corporate & Office Essentials",
    catHi: "कॉर्पोरेट और ऑफिस ज़रूरतें",
    titleEn: "ID Cards",
    titleHi: "आईडी कार्ड",
    descEn: "Durable custom ID cards for schools, colleges, hospitals, offices, and event staff with crisp photo and text clarity.",
    descHi: "स्कूल, कॉलेज, अस्पताल और ऑफिस के लिए साफ फोटो और टेक्स्ट वाले मजबूत आईडी कार्ड।",
    itemsEn: ["School & College Student IDs", "Office & Staff ID Cards", "Custom Layout & Logo Branding", "Bulk Order Ready"],
    itemsHi: ["स्कूल व कॉलेज स्टूडेंट आईडी", "ऑफिस व स्टाफ आईडी कार्ड", "लोगो और कस्टम लेआउट", "बल्क ऑर्डर की सुविधा"]
  },
  promo: {
    catEn: "Corporate & Office Essentials",
    catHi: "कॉर्पोरेट और ऑफिस ज़रूरतें",
    titleEn: "Promotional Materials",
    titleHi: "प्रमोशनल मटेरियल",
    descEn: "Complete promotional printing including pamphlets, flyers, posters, and brand stationery to grow your business reach.",
    descHi: "बिज़नेस प्रमोशन के लिए पैम्फलेट, फ्लायर, पोस्टर और अन्य ब्रांडिंग सामग्री की हाई-क्वालिटी प्रिंटिंग।",
    itemsEn: ["Pamphlets & Flyers", "Posters & Handbills", "Office Branding Prints", "Custom Creative Design"],
    itemsHi: ["पैम्फलेट और फ्लायर", "पोस्टर और हैंडबिल", "ऑफिस ब्रांडिंग प्रिंट्स", "क्रिएटिव डिज़ाइन सपोर्ट"]
  }
};

let isHindi = false;
let currentServiceId = null;

const langBtn = document.getElementById("langToggle");
const homeView = document.getElementById("homeView");
const detailView = document.getElementById("detailView");
const backBtn = document.getElementById("backBtn");

// Language Toggle
langBtn.addEventListener("click", () => {
  isHindi = !isHindi;
  langBtn.textContent = isHindi ? "English" : "हिंदी";

  document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
    el.textContent = isHindi ? el.getAttribute("data-hi") : el.getAttribute("data-en");
  });

  if (currentServiceId && !detailView.classList.contains("hidden")) {
    openServiceDetail(currentServiceId);
  }
});

// Open Service Detail Page
function openServiceDetail(id) {
  const data = SERVICES_DATA[id];
  if (!data) return;
  currentServiceId = id;

  document.getElementById("detailCategory").textContent = isHindi ? data.catHi : data.catEn;
  document.getElementById("detailTitle").textContent = isHindi ? data.titleHi : data.titleEn;
  document.getElementById("detailDesc").textContent = isHindi ? data.descHi : data.descEn;

  const listEl = document.getElementById("detailList");
  listEl.innerHTML = "";
  const items = isHindi ? data.itemsHi : data.itemsEn;
  items.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    listEl.appendChild(li);
  });

  const waMsg = `Hello Gaurav Printing Press,%0AMujhe *${encodeURIComponent(data.titleEn)}* ke baare me jaankari aur rate chahiye.`;
  document.getElementById("detailWaBtn").href = `https://wa.me/919131058233?text=${waMsg}`;

  homeView.classList.add("hidden");
  detailView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".service-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openServiceDetail(btn.getAttribute("data-id"));
  });
});

backBtn.addEventListener("click", () => {
  detailView.classList.add("hidden");
  homeView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Quick Quote Form -> WhatsApp
document.getElementById("quoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const service = document.getElementById("serviceType").value;
  const message = `Hello Gaurav Printing Press,%0AMera naam: ${encodeURIComponent(name)}%0AService: ${encodeURIComponent(service)}%0AKripya rate aur details share karein.`;
  window.open(`https://wa.me/919131058233?text=${message}`, "_blank");
});
