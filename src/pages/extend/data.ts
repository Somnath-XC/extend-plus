/**
 * Static content for the Extend page. Nothing here is rendered directly by components;
 * service.ts serves it, so moving to an API only means changing service.ts.
 */
import type { ExtendPageContent, ExtendRegistrationValues } from "./types";

export const EXTEND_CONTENT: ExtendPageContent = {
  seo: {
    title: "Extend+ Protection | XtraCover",
    description: "Register your phone or laptop for XtraCover Extend+ Protection and get repair support after your brand warranty ends.",
  },

  banner: {
    eyebrow: "XtraCover",
    titleHighlight: "Extend+ Protection",
    title: "Repair support after your brand warranty ends",
    subtitle: "Register your phone or laptop in a few minutes.",
    ctaLabel: "Register your device",
    secondaryCta: { label: "Read the terms", href: "/terms-and-conditions" },
    stats: [
      { value: "₹0", label: "Service charge on repair" },
      { value: "6+ mo", label: "For devices more than 6 months old" },
      { value: "3 yrs", label: "To register after purchase" },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "Three simple steps",
    steps: [
      { icon: "app_registration", title: "Register your device", text: "Fill in the form with your details and your device details." },
      { icon: "verified_user", title: "Use it as usual", text: "Repair support begins after your brand warranty ends." },
      { icon: "build", title: "Raise a repair request", text: "If something goes wrong, raise a request with us." },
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
      "Repair support after your brand warranty ends",
      "₹0 service charge on repair. Spare parts are charged separately",
      "Exclusive offers when you upgrade your device",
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
