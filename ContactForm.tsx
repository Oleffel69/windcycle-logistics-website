import { Send } from "lucide-react";

const inputClass =
  "focus-ring mt-2 w-full rounded-md border border-wind-line bg-white px-4 py-3 text-base text-slate-900 shadow-line transition placeholder:text-slate-400";

export function ContactForm() {
  return (
    <form
      action="https://formsubmit.co/windcyclelog@gmail.com"
      className="rounded-lg border border-wind-line bg-white p-6 shadow-soft sm:p-8"
      method="POST"
    >
      <input name="_captcha" type="hidden" value="false" />
      <input
        name="_subject"
        type="hidden"
        value="New WindCycle Logistics project inquiry"
      />
      <input name="_template" type="hidden" value="table" />
      <input
        aria-hidden="true"
        className="hidden"
        name="_honey"
        tabIndex={-1}
        type="text"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-wind-navy">
          Name
          <input
            autoComplete="name"
            className={inputClass}
            name="name"
            placeholder="Your name"
            required
            type="text"
          />
        </label>

        <label className="block text-sm font-semibold text-wind-navy">
          Company
          <input
            autoComplete="organization"
            className={inputClass}
            name="company"
            placeholder="Company name"
            type="text"
          />
        </label>

        <label className="block text-sm font-semibold text-wind-navy">
          Email
          <input
            autoComplete="email"
            className={inputClass}
            name="email"
            placeholder="name@company.com"
            required
            type="email"
          />
        </label>

        <label className="block text-sm font-semibold text-wind-navy">
          Phone
          <input
            autoComplete="tel"
            className={inputClass}
            name="phone"
            placeholder="360-975-1394"
            type="tel"
          />
        </label>

        <label className="block text-sm font-semibold text-wind-navy sm:col-span-2">
          Project Description
          <textarea
            className={`${inputClass} min-h-36 resize-y`}
            name="project_description"
            placeholder="Blade volumes, project location, timing, stakeholders, and diversion goals"
            required
          />
        </label>
      </div>

      <button
        className="focus-ring mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-wind-green px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-wind-moss sm:w-auto"
        type="submit"
      >
        <Send aria-hidden="true" className="h-5 w-5" />
        Submit Project Inquiry
      </button>
    </form>
  );
}
