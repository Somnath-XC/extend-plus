/**
 * Static content for the Extend page. Nothing here is rendered directly by components;
 * service.ts serves it, so moving to an API only means changing service.ts.
 */
import type { ExtendPageContent, ExtendRegistrationValues } from "./types";

export const EXTEND_CONTENT: ExtendPageContent = {
  // Wording below is the Extend+ Protection plan as defined on the live site
  // (client/src/pages/PricingSection.tsx "Extend+\nProtection" and client/src/pages/extend-plus.tsx)
  // Same title/description the server injects for /extend-plus (server/vite.ts), so they don't flip after load
  seo: {
    title: "Extend+ Protection FREE | Device Protection & Accidental Damage Support",
    description:
      "Get Extend+ Protection FREE with code NOCHARGE. Enjoy accidental damage repair support, doorstep device auction, upgrade offers, and exclusive benefits for mobiles and laptops older than 6 months.",
  },

  banner: {
    eyebrow: "XtraCover",
    titleHighlight: "Extend+ Protection",
    title: "Smart Plans for Stronger Resale Value and Repair Support",
    subtitle:
      "A comprehensive protection plan designed to provide enhanced coverage, greater peace of mind, and long-term value beyond the standard manufacturer's warranty.",
    ctaLabel: "Register your device",
    secondaryCta: { label: "Read the terms", href: "/terms-and-conditions" },
    highlights: [
      { icon: "build", title: "Accidental Damage Repair Service", text: "Protection for your existing device. Begins after brand warranty ends, with ₹0 service cost on repair." },
      { icon: "redeem", title: "Best Upgrade Offers", text: "Exclusive deals for your next device purchase." },
    ],
    stats: [
      { value: "₹0", label: "Service cost on repair" },
      { value: "1", label: "Free device repair during the plan" },
      { value: "6+ mo", label: "For devices more than 6 months old" },
      { value: "3 yrs", label: "To register after purchase" },
    ],
  },

  // From the Extend+ page description (extend-plus.tsx) and its FAQ (components/extended-faq.tsx)
  intro: {
    eyebrow: "Introducing Extend+",
    title: "What is Extend+ Protection?",
    lead: "Purchasing a product is an investment, and protecting that investment is essential. Extend+ Protection offers an additional layer of security, helping to reduce the financial burden associated with repair or replacement costs.",
    pillars: [
      { icon: "shield", title: "Protect", text: "Protection for your existing device that begins after the brand warranty ends." },
      { icon: "build", title: "Repair", text: "One free device repair, with 100% of the service/labour charges waived." },
      { icon: "gavel", title: "Auction", text: "When you upgrade, 100+ buyers compete for your device at your doorstep." },
    ],
    factsTitle: "Plan at a glance",
    facts: [
      { icon: "devices", text: "Mobiles & laptops from authorized sellers in India" },
      { icon: "schedule", text: "Devices more than 6 months old" },
      { icon: "event_available", text: "Register within 3 years of purchase" },
      { icon: "hourglass_top", text: "3-month waiting period before a claim" },
      { icon: "lock", text: "Non-transferable & non-refundable" },
    ],
  },

  // The three steps from the Extend+ page "How It Works" graphic (attached_assets/1234556.png)
  howItWorks: {
    eyebrow: "How it works",
    title: "Three simple steps",
    subtitle: "From registration to repair or upgrade, everything happens online and at your doorstep.",
    ctaLabel: "Register your device",
    steps: [
      { icon: "shield_lock", title: "Secure Your Device Today", text: "Purchase the plan. Link the plan to your device." },
      { icon: "verified", title: "Use Device Worry-Free", text: "Enjoy your device with total peace of mind.", badge: "Zero-Cost" },
      { icon: "upgrade", title: "Raise Request", text: "Ready to upgrade or need a fix? Simply raise a request." },
    ],
  },

  // Same reviews as the Extend+ page (components/extended-testimonials.tsx)
  testimonials: {
    eyebrow: "Customer testimonials",
    title: "What Extend+ customers say",
    items: [
      { quote: "Exchange offers on other apps were a joke for my 2-year-old laptop. Tried the Extend+ auction instead and actually got a much better price. The guy came home to pick it up, so the whole thing was pretty sorted.", name: "Rahul D.", rating: 5, role: "Verified Purchase" },
      { quote: "Used the NOCHARGE promo so enrolled my phone for free. Upgraded it last month through them and the extra 20% off on the new warranty was a nice bonus. Smooth process overall.", name: "Priya S.", rating: 5, role: "Verified Purchase" },
      { quote: "Display broke right after my 1-year brand warranty ended. Extend+ picked it up for free and didn't charge any service fee—I just paid for the screen part. Deducting one star because delivery took a day longer than they said, but it definitely saved me a trip to the service center.", name: "Vikram A.", rating: 4, role: "Verified Purchase" },
      { quote: "Super convenient. Selling an old phone in the local market is always a headache, but this doorstep auction got me a very fair price without leaving the house. Total lifesaver.", name: "Sneha R.", rating: 5, role: "Verified Purchase" },
      { quote: "Good service but make sure you read the details. The home pickup and labor are completely free, which is great, but you still have to pay for the actual spare parts. My phone's motherboard failed, so the part itself was quite costly anyway. Will test the auction feature next time.", name: "Amit P.", rating: 3, role: "Verified Purchase" },
    ],
  },

  // Same questions as the Extend+ page (components/extended-faq.tsx)
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      { question: "Which devices are eligible for Extend+?", answer: "Extend+ is applicable for mobile phones and laptops purchased from certified or authorized sales channels in India. You must register for the Extend+ plan within three (3) years of your original device purchase date. Please note: Devices procured from unauthorized dealers or grey market channels are not eligible." },
      { question: "Can I transfer my Extend+ plan to someone else?", answer: "No, the Extend+ policy is strictly non-transferable and non-refundable. It applies only to the original purchaser and the specific device registered at the time of plan activation. Claims made by subsequent owners will not be entertained." },
      { question: 'What exactly does the "₹0 service cost" repair cover?', answer: "Your Extend+ membership entitles you to one (1) Free Device Repair during the validity of your plan. This means 100% of the service/labor charges are waived. However, this benefit does not cover the cost of replacement parts. If new parts are required, you will need to pay for the cost of the parts upfront." },
      { question: "Are there any types of damage not covered under the repair service?", answer: "Yes. The repair benefit does not cover consumables, cosmetic damages (like scratches), accessories, or preventive maintenance. Additionally, if the device is deemed non-repairable, is liquid-damaged beyond repair, or has been tampered with by an unauthorized service provider, the repair benefit becomes null and void." },
      { question: "How many times can I use the Free Repair Service?", answer: "The Free Device Repair benefit can be utilized exactly once during your Extend+ plan's validity period." },
      { question: "How does the Doorstep Device Auction work?", answer: "When you are ready to upgrade, you can opt into our Auction Service. We will auction your registered device on our authorized platform where 100+ buyers compete for it, ensuring you get a highly competitive market price. Once a device is submitted for auction, you agree to accept the highest bid offered, which is final." },
      { question: "Do I have to auction my device?", answer: "No, participation in the Auction Service is completely optional and at your sole discretion. However, it is a great way to guarantee maximum resale value without leaving your home." },
      { question: "Is there a waiting period before I can make a claim?", answer: "Yes, there is a mandatory waiting period of three (3) months from the date you purchase the Extend+ plan before any claim (repair or auction) can be initiated." },
      {
        question: "What documents and items do I need to provide when making a claim or auctioning my device?",
        answer: "To successfully process a claim, you must provide:",
        points: [
          "The original tax invoice of the device.",
          "All included original accessories in working condition (e.g., box, charger; for mobiles, headphones if included).",
          "A valid Government-issued ID matching the claimant's name.",
          "The device itself, which must have an IMEI/Serial Number that perfectly matches the data provided during Extend+ registration.",
        ],
      },
      { question: "What happens during the doorstep pickup quality check?", answer: "A field executive will visit your location to verify your device. They will check that the IMEI/Serial number matches, the screen and body are intact (no cracks, spots, or dead pixels), all buttons work, and that the original charger/accessories are functioning. Important: You must deactivate all screen locks (PIN, pattern, Face ID, etc.) and factory reset the device before handover." },
      { question: "What if my device fails the physical or functional checks?", answer: "If the device fails the quality checks, is not in working condition, or if you cannot provide the original invoice/accessories/ID, the Extend+ plan benefits become null and void. In this scenario, we will re-evaluate the device based strictly on current market standards and offer you that standard value instead." },
    ],
  },

  form: {
    title: "Register for Extend+ Protection",
    subtitle: "Fill in your details exactly as they appear on your invoice. Fields marked * are required.",
    sections: { personal: "Your details", device: "Device details", address: "Address" },
    termsLabel: "I agree to the",
    termsLink: { label: "Terms & Conditions", href: "/terms-and-conditions" },
    submitLabel: "Register device",
    submittingLabel: "Registering…",
    successTitle: "Registration successful",
    successText: "Your device has been registered for Extend+ Protection. We have sent the confirmation to your email and mobile number.",
    registerAnotherLabel: "Register another device",
    errorTitle: "We couldn't complete your registration",
  },

  options: {
    deviceTypes: [
      { value: "mobile", label: "Mobile", icon: "smartphone" },
      { value: "laptop", label: "Laptop", icon: "laptop_mac" },
    ],
    brands: {
      mobile: [
        { value: "apple", label: "Apple" },
        { value: "samsung", label: "Samsung" },
        { value: "oneplus", label: "OnePlus" },
        { value: "xiaomi", label: "Xiaomi" },
        { value: "vivo", label: "Vivo" },
        { value: "oppo", label: "Oppo" },
        { value: "realme", label: "Realme" },
        { value: "google", label: "Google" },
        { value: "motorola", label: "Motorola" },
        { value: "other", label: "Other" },
      ],
      laptop: [
        { value: "acer", label: "Acer" },
        { value: "apple", label: "Apple" },
        { value: "asus", label: "Asus" },
        { value: "dell", label: "Dell" },
        { value: "hp", label: "HP" },
        { value: "lenovo", label: "Lenovo" },
        { value: "msi", label: "MSI" },
        { value: "samsung", label: "Samsung" },
        { value: "other", label: "Other" },
      ],
    },
    deviceAges: [
      { value: "under-6-months", label: "Less than 6 months" },
      { value: "6-12-months", label: "6 to 12 months" },
      { value: "12-18-months", label: "12 to 18 months" },
      { value: "over-18-months", label: "More than 18 months" },
    ],
    purchaseSources: [
      { value: "brand-store", label: "Brand store / website" },
      { value: "amazon", label: "Amazon" },
      { value: "flipkart", label: "Flipkart" },
      { value: "retail", label: "Retail shop" },
      { value: "xtracover", label: "XtraCover website" },
      { value: "other", label: "Other" },
    ],
    states: [
      "Andhra Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana",
      "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
      "Odisha", "Puducherry", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    ].map((s) => ({ value: s, label: s })),
  },

  sidebar: {
    benefitsTitle: "What you get with Extend+ Protection",
    benefits: [
      "Doorstep Device Auction – auction your device at the best market value",
      "100+ buyers compete for the best price",
      "Accidental Damage Repair Service – protection for your existing device",
      "Repair cover begins after brand warranty ends",
      "₹0 service cost on repair",
      "Best Upgrade Offers – exclusive deals for your next device purchase",
    ],
    help: {
      title: "Need help?",
      text: "Our support team can help you with registration and eligibility.",
      phone: "+91 98765 43210",
      email: "support@xtracover.com",
    },
  },

  eligibility: {
    minInvoiceValue: 5000,
    maxInvoiceValue: 500000,
  },
};

export const EMPTY_REGISTRATION: ExtendRegistrationValues = {
  fullName: "",
  mobile: "",
  email: "",
  deviceType: "mobile",
  brand: "",
  model: "",
  imeiSerial: "",
  deviceAge: "",
  invoiceValue: "",
  purchaseSource: "",
  addressLine: "",
  city: "",
  state: "",
  pincode: "",
  acceptTerms: false,
};
