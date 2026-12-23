import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { EMPTY_REGISTRATION } from "./data";
import { submitExtendRegistration } from "./service";
import { validateExtendForm } from "./validation";
import type { ExtendEligibility, ExtendFieldName, ExtendRegistrationValues } from "./types";

/** Form state, validation and submission for the Extend registration form, kept out of the markup. */
export function useExtendRegistration(rules: ExtendEligibility) {
  const [values, setValues] = useState<ExtendRegistrationValues>(EMPTY_REGISTRATION);
  const [touched, setTouched] = useState<Partial<Record<ExtendFieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validateExtendForm(values, rules), [values, rules]);
  const isValid = Object.keys(errors).length === 0;

  const mutation = useMutation({ mutationFn: submitExtendRegistration });

  function setField<K extends ExtendFieldName>(key: K, value: ExtendRegistrationValues[K]) {
    setValues((v) => {
      const next = { ...v, [key]: value };
      // brand lists and IMEI/serial rules differ per device type
      if (key === "deviceType" && value !== v.deviceType) {
        next.brand = "";
        next.imeiSerial = "";
      }
      return next;
    });
    if (mutation.isError) mutation.reset();
  }

  const markTouched = (key: ExtendFieldName) => setTouched((t) => (t[key] ? t : { ...t, [key]: true }));

  /** Error to show for a field: after it was left once, or after a submit attempt. */
  const errorFor = (key: ExtendFieldName) => (touched[key] || submitted ? errors[key] : undefined);

  /** Returns the first invalid field when the form cannot be sent, so the UI can focus it. */
  function submit(): ExtendFieldName | null {
    setSubmitted(true);
    if (!isValid) return Object.keys(errors)[0] as ExtendFieldName;
    mutation.mutate(values);
    return null;
  }

  function reset() {
    setValues(EMPTY_REGISTRATION);
    setTouched({});
    setSubmitted(false);
    mutation.reset();
  }

  return {
    values,
    setField,
    markTouched,
    errorFor,
    submit,
    reset,
    isSubmitting: mutation.isPending,
    result: mutation.data,
    submitError: mutation.error instanceof Error ? mutation.error.message : mutation.isError ? "Something went wrong. Please try again." : null,
  };
}
