import { useEffect, useRef, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { siteHref } from "@/lib/site";
import { EASE, Check, Icon, Segmented } from "@/shell/ui";
import { useExtendRegistration } from "../useExtendRegistration";
import { Field, Select, controlProps } from "./FormField";
import type { DeviceType, ExtendEligibility, ExtendFieldName, ExtendFormCopy, ExtendFormOptions } from "../types";

interface Props {
  copy: ExtendFormCopy;
  options: ExtendFormOptions;
  eligibility: ExtendEligibility;
}

/** App-relative link for a plain anchor (needed for new-tab links when the app runs under a base path). */

const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export function ExtendRegistrationForm({ copy, options, eligibility }: Props) {
  const { toast } = useToast();
  const form = useExtendRegistration(eligibility);
  const { values, setField, markTouched, errorFor } = form;
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (form.result) toast({ title: copy.successTitle, description: `Reference ID: ${form.result.referenceId}` });
  }, [form.result]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (form.submitError) toast({ title: copy.errorTitle, description: form.submitError, variant: "destructive" });
  }, [form.submitError]); // eslint-disable-line react-hooks/exhaustive-deps

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const firstInvalid = form.submit();
    if (firstInvalid) {
      const root = formRef.current;
      const el =
        root?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`) ??
        root?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"] input`);
      el?.closest<HTMLElement>(".field, .ext-terms")?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
    }
  }

  /** Wires an input/select to form state; `hint` adds helper text under it. */
  const bind = (key: Exclude<ExtendFieldName, "acceptTerms" | "deviceType">, hint?: string) => ({
    ...controlProps(key, errorFor(key), !!hint),
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setField(key, e.target.value),
    onBlur: () => markTouched(key),
  });

  const isMobile = values.deviceType === "mobile";

  if (form.result) {
    return (
      <motion.div className="card card-pad ext-success" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} role="status">
        <span className="ext-success-i"><Icon name="check_circle" fill /></span>
        <h2 className="h3">{copy.successTitle}</h2>
        <p className="muted">{copy.successText}</p>
        <div className="review ext-success-review">
          <div className="kv"><span>Reference ID</span><span className="mono">{form.result.referenceId}</span></div>
          <div className="kv"><span>Name</span><span>{values.fullName}</span></div>
          {values.imeiSerial.trim() && (
            <div className="kv"><span>{isMobile ? "IMEI" : "Serial number"}</span><span className="mono">{values.imeiSerial}</span></div>
          )}
        </div>
        <button type="button" className="btn btn-secondary btn-lg" onClick={form.reset} data-testid="button-extend-register-another">
          <Icon name="add" /> {copy.registerAnotherLabel}
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} className="card card-pad ext-form" onSubmit={onSubmit} noValidate aria-labelledby="ext-form-title" data-testid="form-extend-registration">
      <h2 id="ext-form-title" className="h3">{copy.title}</h2>
      <p className="muted small ext-form-sub">{copy.subtitle}</p>

      <AnimatePresence>
        {form.submitError && (
          <motion.div className="ext-alert" role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <Icon name="error" />
            <div>
              <b>{copy.errorTitle}</b>
              <span>{form.submitError}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <fieldset className="ext-fieldset" disabled={form.isSubmitting}>
        <legend>{copy.sections.personal}</legend>
        <div className="form-grid">
          <Field id="fullName" label="Full name" required error={errorFor("fullName")} full>
            <input {...bind("fullName")} autoComplete="name" placeholder="As on your invoice" />
          </Field>
          <Field id="mobile" label="Mobile number" required error={errorFor("mobile")}>
            <div className="input-affix">
              <span className="pre">+91</span>
              <input {...bind("mobile")} className={`${bind("mobile").className} ext-pre-wide`} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10-digit mobile number" />
            </div>
          </Field>
          <Field id="email" label="Email" required error={errorFor("email")}>
            <input {...bind("email")} type="email" autoComplete="email" placeholder="you@example.com" />
          </Field>
        </div>
      </fieldset>

      <fieldset className="ext-fieldset" disabled={form.isSubmitting}>
        <legend>{copy.sections.device}</legend>
        <div className="field ext-device-type">
          <span className="field-label" id="deviceType-label">Device type <span className="ext-req" aria-hidden="true">*</span></span>
          <Segmented<DeviceType> id="ext-device" options={options.deviceTypes} value={values.deviceType} onChange={(v) => setField("deviceType", v)} />
        </div>
        <div className="form-grid">
          <Field id="brand" label="Brand" required error={errorFor("brand")}>
            <Select {...bind("brand")} options={options.brands[values.deviceType]} placeholder="Select brand" />
          </Field>
          <Field id="model" label="Model" required error={errorFor("model")}>
            <input {...bind("model")} placeholder={isMobile ? "e.g. Galaxy S24" : "e.g. Aspire 7"} />
          </Field>
          <Field
            id="imeiSerial"
            label={isMobile ? "IMEI number" : "Serial number"}
            optional
            error={errorFor("imeiSerial")}
            hint={isMobile ? "Dial *#06# to see your IMEI" : "Printed under the laptop or on the box"}
          >
            <input
              {...bind("imeiSerial", "hint")}
              className={`${bind("imeiSerial").className} mono`}
              inputMode={isMobile ? "numeric" : "text"}
              maxLength={isMobile ? 15 : 25}
              autoComplete="off"
              placeholder={isMobile ? "15-digit IMEI" : "Device serial number"}
            />
          </Field>
          <Field id="purchaseDate" label="Purchase date" required error={errorFor("purchaseDate")}>
            <input {...bind("purchaseDate")} type="date" max={todayISO()} />
          </Field>
          <Field id="invoiceValue" label="Invoice value" required error={errorFor("invoiceValue")}>
            <div className="input-affix">
              <span className="pre">₹</span>
              <input {...bind("invoiceValue")} className={`${bind("invoiceValue").className} mono`} type="number" inputMode="numeric" min={0} placeholder="e.g. 45000" />
            </div>
          </Field>
          <Field id="purchaseSource" label="Purchased from" required error={errorFor("purchaseSource")}>
            <Select {...bind("purchaseSource")} options={options.purchaseSources} placeholder="Select where you bought it" />
          </Field>
        </div>
      </fieldset>

      <fieldset className="ext-fieldset" disabled={form.isSubmitting}>
        <legend>{copy.sections.address}</legend>
        <div className="form-grid">
          <Field id="addressLine" label="Address" required error={errorFor("addressLine")} full>
            <input {...bind("addressLine")} autoComplete="street-address" placeholder="House no., building, street, area" />
          </Field>
          <Field id="city" label="City" required error={errorFor("city")}>
            <input {...bind("city")} autoComplete="address-level2" placeholder="City" />
          </Field>
          <Field id="state" label="State" required error={errorFor("state")}>
            <Select {...bind("state")} options={options.states} placeholder="Select state" />
          </Field>
          <Field id="pincode" label="Pincode" required error={errorFor("pincode")}>
            <input {...bind("pincode")} className={`${bind("pincode").className} mono`} inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="6-digit pincode" />
          </Field>
        </div>
      </fieldset>

      <div className="ext-terms" data-field="acceptTerms">
        <Check checked={values.acceptTerms} onChange={(v) => { setField("acceptTerms", v); markTouched("acceptTerms"); }}>
          <span>
            {copy.termsLabel}{" "}
            <a href={siteHref(copy.termsLink.href)} target="_blank" rel="noopener noreferrer">{copy.termsLink.label}</a>
          </span>
        </Check>
        {errorFor("acceptTerms") && (
          <span className="hint err" role="alert"><Icon name="error" /> {errorFor("acceptTerms")}</span>
        )}
      </div>

      <div className="ext-actions">
        <span className="hint"><Icon name="lock" /> Your details are kept private</span>
        <button type="submit" className="btn btn-accent btn-lg" disabled={form.isSubmitting} data-testid="button-extend-submit">
          {form.isSubmitting ? (
            <><span className="ext-spinner" aria-hidden="true" /> {copy.submittingLabel}</>
          ) : (
            <>{copy.submitLabel} <Icon name="arrow_forward" className="slide" /></>
          )}
        </button>
      </div>
    </form>
  );
}
