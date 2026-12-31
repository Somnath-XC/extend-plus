import { z } from "zod";
import type { ExtendEligibility, ExtendFieldName, ExtendFormErrors, ExtendRegistrationValues } from "./types";

const required = (label: string) => z.string().trim().min(1, `${label} is required`);
/** May be left empty; the format is checked only when something is entered. */
const optional = (format: RegExp, message: string) => z.string().trim().refine((v) => !v || format.test(v), message);

/** Builds the schema from the eligibility rules so they can come from the API too. */
export function buildExtendSchema(rules: ExtendEligibility) {
  return z
    .object({
      fullName: required("Full name")
        .min(3, "Enter your full name")
        .regex(/^[A-Za-z][A-Za-z .'-]*$/, "Use letters only"),
      mobile: required("Mobile number").regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
      email: required("Email").email("Enter a valid email address"),
      deviceType: z.enum(["mobile", "laptop"]),
      brand: required("Brand"),
      model: required("Model").min(2, "Enter the model name"),
      deviceAge: required("Device age"),
      invoiceValue: required("Invoice value"),
      purchaseSource: required("Purchase source"),
      addressLine: optional(/^[\s\S]{5,}$/, "Address must be at least 5 characters"),
      city: optional(/^[A-Za-z .-]+$/, "Enter a valid city"),
      state: z.string(),
      pincode: optional(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode"),
      acceptTerms: z.boolean().refine((v) => v, "Please accept the terms to continue"),
    })
    .superRefine((v, ctx) => {
      if (v.invoiceValue) {
        const n = Number(v.invoiceValue);
        if (!Number.isFinite(n) || n < rules.minInvoiceValue || n > rules.maxInvoiceValue) {
          ctx.addIssue({
            code: "custom",
            path: ["invoiceValue"],
            message: `Invoice value must be between ₹${rules.minInvoiceValue.toLocaleString("en-IN")} and ₹${rules.maxInvoiceValue.toLocaleString("en-IN")}`,
          });
        }
      }
    });
}

/** Returns the first error per field, empty when the form is valid. */
export function validateExtendForm(values: ExtendRegistrationValues, rules: ExtendEligibility): ExtendFormErrors {
  const result = buildExtendSchema(rules).safeParse(values);
  if (result.success) return {};
  const errors: ExtendFormErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as ExtendFieldName;
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
