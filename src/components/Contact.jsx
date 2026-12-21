import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import company from "../data/company";

const serviceOptions = [
  "Software Development", "Web Application Development", "Mobile Application Development",
  "AI & Machine Learning", "Cloud Solutions", "Data Analytics", "ERP Solutions",
  "Digital Transformation", "IT Consulting", "Other",
];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[0-9+\-\s()]{7,15}$/;

const initialForm = {
  name: "", email: "", phone: "", company: "", service: "", message: "",
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.trim()) e.email = "Work email is required.";
    else if (!emailRe.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    else if (!phoneRe.test(form.phone)) e.phone = "Enter a valid phone number.";
    if (!form.service) e.service = "Please select a service.";
    if (!form.message.trim()) e.message = "Tell us a little about your project.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (ev) =>
    setForm((f) => ({ ...f, [field]: ev.target.value }));

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      // ------------------------------------------------------------------
      // Integration point: connect EmailJS / Resend / Formspree / your API.
      // Example (EmailJS):
      //   await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      // For now this simulates a network call.
      // ------------------------------------------------------------------
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative bg-midnight-950 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-mist sm:text-4xl">
            LET'S BUILD THE <span className="gradient-text">FUTURE TOGETHER</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-skyan-300" size={20} />
                <div>
                  <p className="font-display font-semibold text-mist">Office</p>
                  <p className="mt-1 text-sm text-mist/60">
                    {company.address.line1}, {company.address.line2}
                    <br />
                    {company.address.city}, {company.address.state}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 text-skyan-300" size={20} />
                <div>
                  <p className="font-display font-semibold text-mist">Phone</p>
                  <a href={`tel:${company.phone}`} className="mt-1 block text-sm text-mist/60 hover:text-skyan-300">
                    {company.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 text-skyan-300" size={20} />
                <div>
                  <p className="font-display font-semibold text-mist">Email</p>
                  <a href={`mailto:${company.email}`} className="mt-1 block text-sm text-mist/60 hover:text-skyan-300">
                    {company.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-skyan-400/10">
              {import.meta.env.VITE_GOOGLE_MAPS_API_KEY ? (
                <iframe
                  title="Office location"
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(company.mapLocation.embedQuery)}`}
                />
              ) : (
                <div className="grid-bg flex h-full w-full items-center justify-center bg-midnight-900 text-center">
                  <div>
                    <MapPin className="mx-auto text-skyan-300/50" size={28} />
                    <p className="mt-2 text-xs text-mist/40">
                      Map preview — add VITE_GOOGLE_MAPS_API_KEY to enable
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Form column */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-3 rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Full Name" error={errors.name}>
                <input
                  value={form.name}
                  onChange={handleChange("name")}
                  className="input"
                  placeholder="Your name"
                />
              </Field>
              <Field label="Work Email" error={errors.email}>
                <input
                  value={form.email}
                  onChange={handleChange("email")}
                  className="input"
                  placeholder="you@company.com"
                  type="email"
                />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className="input"
                  placeholder="+91 90000 12345"
                />
              </Field>
              <Field label="Company">
                <input
                  value={form.company}
                  onChange={handleChange("company")}
                  className="input"
                  placeholder="Your company"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Service Required" error={errors.service}>
                  <select value={form.service} onChange={handleChange("service")} className="input">
                    <option value="">Select a service</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Message" error={errors.message}>
                  <textarea
                    value={form.message}
                    onChange={handleChange("message")}
                    className="input min-h-[120px] resize-y"
                    placeholder="Tell us about your project..."
                  />
                </Field>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-midnight-950 transition-transform hover:scale-[1.02] disabled:opacity-70 sm:w-auto"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending...
                </>
              ) : (
                "Send Enquiry"
              )}
            </button>

            {status === "success" && (
              <p className="mt-4 flex items-center gap-2 text-sm text-emerald-400">
                <CheckCircle2 size={16} /> Thanks — your enquiry has been recorded. We'll be in touch soon.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 flex items-center gap-2 text-sm text-red-400">
                <AlertCircle size={16} /> Something went wrong. Please try again.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, error, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-mist/50">
      {label}
    </span>
    {children}
    {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
  </label>
);

export default Contact;
