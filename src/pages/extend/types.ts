/**
 * Contracts for the Extend page. The static data in data.ts and the mocks in service.ts
 * both satisfy these types, so an API that returns the same shapes can replace them without UI changes.
 */

export type DeviceType = "mobile" | "laptop";

export interface Option<T extends string = string> {
  value: T;
  label: string;
}

export interface BannerHighlight {
  icon: string;
  title: string;
  text: string;
}

export interface BannerStat {
  value: string;
  label: string;
}

export interface ExtendBannerContent {
  eyebrow: string;
  /** Leading, highlighted part of the heading (the plan name) */
  titleHighlight: string;
  /** Supporting line shown under the highlight */
  title: string;
  subtitle: string;
  ctaLabel: string;
  secondaryCta: { label: string; href: string };
  highlights: BannerHighlight[];
  stats: BannerStat[];
}

export interface ExtendFormOptions {
  deviceTypes: (Option<DeviceType> & { icon: string })[];
  brands: Record<DeviceType, Option[]>;
  /** Approximate time since purchase; customers rarely remember the exact date */
  deviceAges: Option[];
  purchaseSources: Option[];
  states: Option[];
}

export interface ExtendSidebarContent {
  benefitsTitle: string;
  benefits: string[];
  help: { title: string; text: string; phone: string; email: string };
}

export interface ExtendFormCopy {
  title: string;
  subtitle: string;
  sections: { personal: string; device: string; address: string };
  termsLabel: string;
  termsLink: { label: string; href: string };
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  successText: string;
  registerAnotherLabel: string;
  errorTitle: string;
}

export interface ExtendEligibility {
  minInvoiceValue: number;
  maxInvoiceValue: number;
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export interface ExtendIntroContent extends SectionHeading {
  /** Opening line under the heading */
  lead: string;
  /** What the plan does, one card each */
  pillars: { icon: string; title: string; text: string }[];
  factsTitle: string;
  facts: { icon: string; text: string }[];
}

export interface ExtendStep {
  icon: string;
  title: string;
  text: string;
  badge?: string;
}

export interface ExtendHowItWorksContent extends SectionHeading {
  ctaLabel: string;
  steps: ExtendStep[];
}

export interface ExtendTestimonial {
  quote: string;
  name: string;
  /** 1–5 */
  rating: number;
  role: string;
}

export interface ExtendTestimonialsContent extends SectionHeading {
  items: ExtendTestimonial[];
}

export interface ExtendFaqItem {
  question: string;
  answer: string;
  /** Optional bullet list shown after the answer */
  points?: string[];
}

export interface ExtendFaqContent extends SectionHeading {
  items: ExtendFaqItem[];
}

/** Everything the page renders. Today it comes from data.ts; later from an API. */
export interface ExtendPageContent {
  seo: { title: string; description: string };
  banner: ExtendBannerContent;
  intro: ExtendIntroContent;
  howItWorks: ExtendHowItWorksContent;
  testimonials: ExtendTestimonialsContent;
  faq: ExtendFaqContent;
  form: ExtendFormCopy;
  options: ExtendFormOptions;
  sidebar: ExtendSidebarContent;
  eligibility: ExtendEligibility;
}

export interface ExtendRegistrationValues {
  fullName: string;
  mobile: string;
  email: string;
  deviceType: DeviceType;
  brand: string;
  model: string;
  imeiSerial: string;
  deviceAge: string;
  invoiceValue: string;
  purchaseSource: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
  acceptTerms: boolean;
}

export type ExtendFieldName = keyof ExtendRegistrationValues;
export type ExtendFormErrors = Partial<Record<ExtendFieldName, string>>;

export interface ExtendRegistrationResult {
  referenceId: string;
  message: string;
}
