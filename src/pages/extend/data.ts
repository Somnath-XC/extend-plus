/**
 * Static content for the Extend page. Nothing here is rendered directly by components;
 * service.ts serves it, so moving to an API only means changing service.ts.
 */
import type { ExtendPageContent, ExtendRegistrationValues } from "./types";

export const EXTEND_CONTENT: ExtendPageContent = {
  seo: {
    title: "Extend+ Protection | XtraCover",
    description: "Register your phone or laptop for XtraCover Extend+ Protection: accidental damage repair, a doorstep auction when you sell, and offers on your next device.",
  },

  banner: {
    eyebrow: "XtraCover",
    titleHighlight: "Extend+ Protection",
    title: "Protect, sell and upgrade your device with one plan",
    subtitle: "Accidental damage repair for the phone or laptop you own, a doorstep auction when you want to sell it, and offers on your next one.",
    ctaLabel: "Register your device",
    secondaryCta: { label: "Read the terms", href: "/terms-and-conditions" },
    stats: [
      { value: "₹0", label: "Service charge on repair" },
      { value: "6+ Months", label: "For devices more than 6 months old" },
      { value: "3 yrs", label: "To register after purchase" },
    ],
    scenes: [
      { id: "repair", icon: "build", label: "Repair", text: "Accidental damage? We help repair it." },
      { id: "sell", icon: "gavel", label: "Sell", text: "Ready to sell? Buyers bid for your device." },
      { id: "upgrade", icon: "upgrade", label: "Upgrade", text: "Buying a new one? Get exclusive offers." },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "Four simple steps",
    steps: [
      { icon: "app_registration", title: "Register your device", text: "Fill in the form with your details and your device details." },
      { icon: "build", title: "Get it repaired", text: "Accidental damage repair begins after your brand warranty ends. You pay only for spare parts." },
      { icon: "gavel", title: "Sell by auction", text: "We pick up your device from your doorstep and 100+ buyers bid for it." },
      { icon: "upgrade", title: "Upgrade", text: "Get exclusive offers on your next device and 20% off a one-year extended warranty." },
    ],
  },

  // Same reviews as the Extend+ page (components/extended-testimonials.tsx)
  testimonials: {
    eyebrow: "Customer testimonials",
    title: "What Extend+ customers say",
    items: [
      { quote: "Exchange offers on other apps were a joke for my 2-year-old laptop. Tried the Extend+ auction instead and actually got a much better price. The guy came home to pick it up, so the whole thing was pretty sorted.", name: "Rahul D.", rating: 5, role: "Verified Purchase" },
      { quote: "Display broke right after my 1-year brand warranty ended. Extend+ picked it up for free and didn't charge any service fee—I just paid for the screen part. Deducting one star because delivery took a day longer than they said, but it definitely saved me a trip to the service center.", name: "Vikram A.", rating: 4, role: "Verified Purchase" },
      { quote: "Super convenient. Selling an old phone in the local market is always a headache, but this doorstep auction got me a very fair price without leaving the house. Total lifesaver.", name: "Sneha R.", rating: 5, role: "Verified Purchase" },
      { quote: "Good service but make sure you read the details. The home pickup and labor are completely free, which is great, but you still have to pay for the actual spare parts. My phone's motherboard failed, so the part itself was quite costly anyway. Will test the auction feature next time.", name: "Amit P.", rating: 3, role: "Verified Purchase" },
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
    successText: "Your device has been registered for Extend+ Protection. Please save your reference ID.",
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
      "Accidental damage repair after your brand warranty ends",
      "₹0 service charge on repair. Spare parts are charged separately",
      "Doorstep auction with 100+ buyers. The final price depends on the bids",
      "Exclusive offers on your next device",
      "20% off a one-year extended warranty",
    ],
    help: {
      title: "Need help?",
      text: "Our support team can help you with registration and eligibility.",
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
  deviceAge: "",
  invoiceValue: "",
  purchaseSource: "",
  addressLine: "",
  city: "",
  state: "",
  pincode: "",
  acceptTerms: false,
};
