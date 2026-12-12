import type { Landing } from "./types";
const R = (href: string, label: string) => ({ href, label });

export const sriLanka: Landing = {
  slug: "sri-lanka", name: "Sri Lanka", mode: "url", placeholder: "https://example.lk",
  title: "QR Code Generator Sri Lanka – Free, with LKR Menus & WhatsApp",
  h1: "Free QR Code Generator for Sri Lanka",
  description: "Free QR code generator for Sri Lankan businesses: LKR menus, WhatsApp codes, vCards and dynamic QR with scan tracking. No signup to start.",
  intro: "Sri Lankan businesses already run on phones: WhatsApp for orders, Facebook for marketing, bank apps for payments. QR codes connect the printed world to all of them. This page explains how shops, restaurants, tuition teachers and tour operators across Sri Lanka use a free QR code generator, and what to know about local payment QR codes.",
  sections: [
    { h: "Why QR codes suit Sri Lanka", p: ["Smartphone penetration is high, mobile data is affordable and WhatsApp is near-universal. Most small businesses lack a full website but have a Facebook page, a WhatsApp number or both. A QR code needs no website: it can open a chat, a page or a Google Maps pin.", "Tourism adds another reason. Millions of visitors want menus, tours and directions in English, and a code on a window or vehicle answers them without a language barrier."] },
    { h: "Examples from Sri Lankan businesses", list: ["A Galle Fort cafe puts a QR menu with LKR prices on every table and updates the daily special from a phone.", "A Kandy tuition teacher prints a WhatsApp QR on posters: \"Grade 10 Science – scan to join\".", "A Colombo property agent uses a dynamic QR per For Sale board and tracks which road gets more scans.", "A Mirissa tuk-tuk driver uses a WhatsApp QR on the windscreen for whale-watching and day-tour bookings.", "A Nugegoda boutique links a Google review QR on bags."], p: ["None of these require a developer or a monthly subscription."] },
    { h: "WhatsApp numbers in Sri Lankan format", p: ["WhatsApp links need the international format. A mobile number written as 077 123 4567 becomes 94771234567: drop the leading zero and prefix the country code 94. Landlines work only if they are registered with WhatsApp. Use our WhatsApp generator, which builds the wa.me link and can pre-fill an enquiry message."] },
    { h: "LKR pricing in digital menus", p: ["Our menu QR type defaults to LKR. Enter prices as you print them, for example 1,250 or 1250.00. Hotels serving tourists often show both rupees and dollars in the item description. Update prices when inflation or supplier costs change; the printed QR stays the same."] },
    { h: "LankaQR and payment codes: what to know", p: ["LankaQR is the national standard for QR-based payments in Sri Lanka, enabling customers to pay merchants using bank or wallet apps. Payment QR codes are issued by your bank or payment provider, tied to your merchant account, and follow a strict format. This site does not create or replace those codes, and you should never rebuild a payment QR from a screenshot.", "What you can do is put your bank-issued LankaQR beside a dynamic QR that points to your menu, WhatsApp or review page, with clear labels so customers do not confuse the two."] },
    { h: "Print and placement in tropical conditions", p: ["Heat, humidity and sun fade printing quickly on the coast. Use laminated or UV-resistant vinyl stickers, avoid bare paper on exterior walls, and test scanning at midday glare and after dark. Make codes larger for windows and road signs."] },
    { h: "Getting started", p: ["Use the free generator on this page for an instant static code. If you want to edit the destination later and see how many people scanned, create a free account and make a dynamic QR. It takes about two minutes, and works with Dialog, Mobitel, Hutch and Airtel networks because scanning only needs a normal mobile connection."] },
  ],
  faqs: [
    { q: "Is the QR code generator free for Sri Lankan users?", a: "Yes, completely free. No plans, trials, subscriptions or scan limits, and static codes need no signup." },
    { q: "Can I show prices in rupees?", a: "Yes, the menu type uses LKR by default." },
    { q: "Does this create LankaQR payment codes?", a: "No. LankaQR codes are issued by your bank or provider. Use them alongside your dynamic QR." },
    { q: "How do I write my WhatsApp number?", a: "Use 94 followed by the number without the leading zero, for example 94771234567." },
  ],
  related: [R("/qr-code-generator/whatsapp", "WhatsApp QR code"), R("/qr-code-generator/menu", "QR menu"), R("/use-cases/tourism", "Tourism QR codes")],
};
