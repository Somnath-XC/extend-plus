/**
 * Data access for the Extend page. These are the only functions to change for API integration:
 * keep the signatures and replace the bodies with `fetch(...)` calls to the BBG API.
 */
import { EXTEND_CONTENT } from "./data";
import type { ExtendPageContent, ExtendRegistrationResult, ExtendRegistrationValues } from "./types";

export const EXTEND_CONTENT_QUERY_KEY = ["extend", "content"] as const;

/** Mock only: submitting this IMEI/serial shows the error state, as an API rejection would. */
export const MOCK_DUPLICATE_SERIAL = "000000000000000";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Later: `return apiRequest("/api/extend/content")` */
export async function fetchExtendContent(): Promise<ExtendPageContent> {
  return EXTEND_CONTENT;
}

/** Later: `return apiRequest("/api/extend/register", { method: "POST", body: values })` */
export async function submitExtendRegistration(values: ExtendRegistrationValues): Promise<ExtendRegistrationResult> {
  await delay(1200);
  if (values.imeiSerial.trim() === MOCK_DUPLICATE_SERIAL) {
    throw new Error("This IMEI / serial number is already registered for Extend.");
  }
  return {
    referenceId: `EXT-${Date.now().toString(36).toUpperCase()}`,
    message: "Registration received",
  };
}
