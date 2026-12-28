"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Phone,
} from "lucide-react";
import { COMPANY } from "@/data/company";

const SERVICE_OPTIONS = [
  "Pre-Engineered Buildings (PEB)",
  "Structural Steel & Heavy Fabrication",
  "Cladding & Glazing Systems",
  "Effluent & Sewage Treatment (ETP / STP)",
  "Reverse Osmosis (RO) & Zero Liquid Discharge (ZLD)",
  "Turnkey Pipeline & Ancillary Works",
  "Operation & Maintenance (O&M / AMC)",
  "General Corporate Enquiry",
];

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    service: defaultService || SERVICE_OPTIONS[0],
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverNote, setServerNote] = useState<string>("");
  const [mailtoFallback, setMailtoFallback] = useState<string>("");

  function validate(data: FormValues): FormErrors {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!data.companyName.trim()) {
      next.companyName = "Please enter your company or organization name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const cleanedPhone = data.phone.replace(/[\s\-()]/g, "");
    if (cleanedPhone.length < 8 || !/^[+]?\d{8,15}$/.test(cleanedPhone)) {
      next.phone = "Please enter a valid phone number with country/area code.";
    }
    if (!data.service) {
      next.service = "Please select a service category.";
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      next.message =
        "Please describe your project requirements (minimum 15 characters).";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    setServerNote("");

    const subject = encodeURIComponent(
      `Project Enquiry: ${values.service} — ${values.companyName}`
    );
    const body = encodeURIComponent(
      `Full Name: ${values.fullName}\nCompany: ${values.companyName}\nEmail: ${values.email}\nPhone: ${values.phone}\nService Interested In: ${values.service}\n\nProject Requirements:\n${values.message}`
    );
    const mailtoUrl = `mailto:${COMPANY.emailPrimary}?cc=${COMPANY.emailSecondary}&subject=${subject}&body=${body}`;
    setMailtoFallback(mailtoUrl);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await res.json()) as {
        ok: boolean;
        delivered?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!res.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setStatus("error");
        setServerNote(
          payload.message ||
            "Unable to process the enquiry right now. Please contact us directly by phone or email."
        );
        return;
      }

      setStatus("success");
      setServerNote(
        payload.message ||
          "Your enquiry has been validated and prepared for our engineering desk."
      );
      setValues({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        service: SERVICE_OPTIONS[0],
        message: "",
      });
      setErrors({});
    } catch {
      setStatus("error");
      setServerNote(
        "A network error occurred while submitting. You can use the direct email or phone links below."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="border-b border-slate-100 pb-5">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
          Technical &amp; Commercial Enquiry
        </span>
        <h2 className="mt-1.5 text-2xl font-bold text-[#0B1F3A]">
          Request a Project Proposal
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Share your structural, PEB, cladding, or water treatment scope. Our
          engineering team will respond promptly.
        </p>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mt-6 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-semibold">Enquiry Recorded</p>
              <p className="mt-1 text-emerald-900">{serverNote}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {mailtoFallback && (
                  <a
                    href={mailtoFallback}
                    className="inline-flex items-center gap-1.5 rounded bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send Copy via Email Client
                  </a>
                )}
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div>
              <p className="font-semibold">Submission Notice</p>
              <p className="mt-1">{serverNote}</p>
              {mailtoFallback && (
                <a
                  href={mailtoFallback}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-800 underline"
                >
                  Open pre-filled email to {COMPANY.emailPrimary}
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={values.fullName}
            onChange={(e) =>
              setValues((v) => ({ ...v, fullName: e.target.value }))
            }
            placeholder="Your full name"
            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.fullName
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-300 focus:border-[#0B1F3A] focus:ring-emerald-600/20"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Company Name <span className="text-red-600">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            value={values.companyName}
            onChange={(e) =>
              setValues((v) => ({ ...v, companyName: e.target.value }))
            }
            placeholder="Organization / Plant name"
            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.companyName
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-300 focus:border-[#0B1F3A] focus:ring-emerald-600/20"
            }`}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={(e) =>
              setValues((v) => ({ ...v, email: e.target.value }))
            }
            placeholder="you@company.com"
            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-300 focus:border-[#0B1F3A] focus:ring-emerald-600/20"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) =>
              setValues((v) => ({ ...v, phone: e.target.value }))
            }
            placeholder="+91 XXXXX XXXXX"
            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.phone
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-300 focus:border-[#0B1F3A] focus:ring-emerald-600/20"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Service Interested In <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(e) =>
              setValues((v) => ({ ...v, service: e.target.value }))
            }
            className="mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Project Requirements / Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(e) =>
              setValues((v) => ({ ...v, message: e.target.value }))
            }
            placeholder="Include project location, approximate built-up area (sq. ft.) or treatment capacity (KLD/MLD), and expected timeline..."
            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.message
                ? "border-red-400 focus:ring-red-200"
                : "border-slate-300 focus:border-[#0B1F3A] focus:ring-emerald-600/20"
            }`}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          Direct desk:{" "}
          <a
            href={`mailto:${COMPANY.emailPrimary}`}
            className="font-medium text-[#0B1F3A] hover:text-emerald-700"
          >
            {COMPANY.emailPrimary}
          </a>
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
