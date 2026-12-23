import { z } from "zod";
import type { ExtendEligibility, ExtendFieldName, ExtendFormErrors, ExtendRegistrationValues } from "./types";

const required = (label: string) => z.string().trim().min(1, `${label} is required`);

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
      // optional: the format is only checked when a value is entered (see superRefine)
      imeiSerial: z.string(),
      purchaseDate: required("Purchase date"),
      invoiceValue: required("Invoice value"),
      purchaseSource: required("Purchase source"),
      addressLine: required("Address").min(5, "Address must be at least 5 characters"),
      city: required("City").regex(/^[A-Za-z .-]+$/, "Enter a valid city"),
      state: required("State"),
      pincode: required("Pincode").regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode"),
      acceptTerms: z.boolean().refine((v) => v, "Please accept the terms to continue"),
    })
    .superRefine((v, ctx) => {
      const serial = v.imeiSerial.trim();
      if (serial) {
        const ok = v.deviceType === "mobile" ? /^\d{15}$/.test(serial) : /^[A-Za-z0-9-]{6,25}$/.test(serial);
        if (!ok) {
          ctx.addIssue({
            code: "custom",
            path: ["imeiSerial"],
            message: v.deviceType === "mobile" ? "IMEI must be exactly 15 digits" : "Enter a valid serial number (6–25 letters or digits)",
          });
        }
      }

      if (v.purchaseDate) {
        const bought = new Date(`${v.purchaseDate}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const ageDays = Math.floor((today.getTime() - bought.getTime()) / 86_400_000);
        if (Number.isNaN(ageDays)) ctx.addIssue({ code: "custom", path: ["purchaseDate"], message: "Enter a valid date" });
        else if (ageDays < 0) ctx.addIssue({ code: "custom", path: ["purchaseDate"], message: "Purchase date cannot be in the future" });
        else if (ageDays > rules.maxDeviceAgeDays)
          ctx.addIssue({ code: "custom", path: ["purchaseDate"], message: `Devices older than ${rules.maxDeviceAgeDays} days are not eligible` });
      }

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
