import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 py-20">
      <div className="max-w-lg text-center">
        <span className="font-mono text-sm font-bold uppercase tracking-widest text-emerald-700">
          404 — Page Not Found
        </span>
        <h1 className="mt-3 text-3xl font-bold text-[#0B1F3A] sm:text-4xl">
          The Requested Page Could Not Be Located
        </h1>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Please return to the Hitech Enviro Solutions homepage or browse our
          services and project portfolio.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-100"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
