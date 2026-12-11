"use client";

import { ChevronDown, Mail } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { additionalProducts, company, products } from "../content";
import { productEvent } from "./catalog";

const fields = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  product: "Product",
  message: "Requirements",
} as const;
const generalEnquiry = "Other / general enquiry";

type Field = keyof typeof fields;
type Errors = Partial<Record<Field, string>>;

export function EnquiryForm() {
  const [product, setProduct] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState("");

  useEffect(() => {
    function selectProduct(event: Event) {
      setProduct((event as CustomEvent<string>).detail);
      setDraft("");
    }
    window.addEventListener(productEvent, selectProduct);
    return () => window.removeEventListener(productEvent, selectProduct);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: Field) => String(data.get(key) ?? "").trim();
    const values = { name: read("name"), email: read("email"), phone: read("phone"), product: read("product"), message: read("message") };
    const issues: Errors = {};
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    const phoneDigits = values.phone.replace(/\D/g, "");

    if (!values.name) issues.name = "Enter your name.";
    if (!values.email || emailInput.validity.typeMismatch) issues.email = "Enter a valid email address.";
    if (values.phone && (!/^\+?[\d\s().-]+$/.test(values.phone) || phoneDigits.length < 7 || phoneDigits.length > 15)) {
      issues.phone = "Enter a valid phone number.";
    }
    if (!values.message) issues.message = "Tell us what you need.";
    setErrors(issues);

    const firstInvalid = (Object.keys(issues) as Field[])[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement).focus();
      setDraft("");
      return;
    }

    const subject = values.product && values.product !== generalEnquiry
      ? `Product enquiry | ${values.product}`
      : `General enquiry | ${company.name}`;
    const body = (Object.entries(fields) as [Field, string][])
      .filter(([field]) => values[field])
      .map(([field, label]) => field === "message"
        ? `${label}:\r\n${values.message.replace(/\r\n?|\n/g, "\r\n")}`
        : `${label}: ${values[field]}`)
      .join("\r\n\r\n");
    const href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(href);
    window.location.href = href;
  }

  function errorProps(field: Field) {
    return { "aria-invalid": errors[field] ? true : undefined, "aria-describedby": errors[field] ? `error-${field}` : undefined };
  }

  function edit(field: Field) {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (draft) setDraft("");
  }

  return (
    <form className="enquiry-form" noValidate onSubmit={handleSubmit} aria-labelledby="form-heading" data-reveal>
      <h3 id="form-heading">Send an enquiry</h3>
      <p>Share the product, grade, or quantity you’re looking for.</p>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="enquiry-name">Full name <span aria-hidden="true">*</span></label>
          <input name="name" id="enquiry-name" placeholder="Your name" autoComplete="name" required maxLength={100} {...errorProps("name")} onChange={() => edit("name")} />
          {errors.name && <small id="error-name">{errors.name}</small>}
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-email">Email address <span aria-hidden="true">*</span></label>
          <input name="email" id="enquiry-email" type="email" placeholder="you@company.com" autoComplete="email" required maxLength={160} {...errorProps("email")} onChange={() => edit("email")} />
          {errors.email && <small id="error-email">{errors.email}</small>}
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="enquiry-phone">Phone</label>
          <input name="phone" id="enquiry-phone" type="tel" placeholder="Your phone number" autoComplete="tel" maxLength={30} {...errorProps("phone")} onChange={() => edit("phone")} />
          {errors.phone && <small id="error-phone">{errors.phone}</small>}
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-product">Product</label>
          <div className="select-wrap">
            <select name="product" id="enquiry-product" value={product} onChange={(event) => { setProduct(event.target.value); edit("product"); }}>
              <option value="">Select a product</option>
              {[...products.map((item) => item.name), ...additionalProducts].map((item) => <option key={item}>{item}</option>)}
              <option>{generalEnquiry}</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="enquiry-message">Your requirements <span aria-hidden="true">*</span></label>
        <textarea name="message" id="enquiry-message" rows={4} maxLength={650} placeholder="Include the grade or quantity you need, if known." required {...errorProps("message")} onChange={() => edit("message")} />
        {errors.message && <small id="error-message">{errors.message}</small>}
      </div>
      <div className="form-actions">
        <button className="button button--primary" type="submit"><Mail size={17} aria-hidden="true" /> Open email draft</button>
        <p>Review the prefilled enquiry and press Send in your email app.</p>
      </div>
      <div className="form-status" role="status">
        {draft && <p>Your draft is ready. <a href={draft}>Reopen email draft</a> or email <a href={`mailto:${company.email}`}>{company.email}</a>.</p>}
      </div>
    </form>
  );
}
