import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import SocialIcon from "./SocialIcon";
import company from "../data/company";
import Logo from "./Logo";

const companyLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Solutions", to: "/solutions" },
  { label: "Products", to: "/products" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

const serviceLinks = [
  "Software Development", "AI & Machine Learning", "Cloud Solutions",
  "Data Analytics", "Digital Transformation",
];

const socials = [
  { name: "linkedin", href: company.socialLinks.linkedin, label: "LinkedIn" },
  { name: "instagram", href: company.socialLinks.instagram, label: "Instagram" },
  { name: "facebook", href: company.socialLinks.facebook, label: "Facebook" },
  { name: "youtube", href: company.socialLinks.youtube, label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-skyan-400/10 bg-midnight-950">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="Nexiora – home" className="inline-block">
              <Logo size="lg" showTagline={false} />
            </Link>
            <p className="mt-2 text-sm font-medium text-skyan-300/70">{company.tagline}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist/50">
              {company.positioning}
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-skyan-400/15 text-mist/60 transition-colors hover:border-skyan-300 hover:text-skyan-300"
                >
                  <SocialIcon name={s.name} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-mist">Company</h4>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-mist/50 hover:text-skyan-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-mist">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-mist/50 hover:text-skyan-300">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-mist">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-mist/50">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-skyan-300/70" />
                {company.address.line1}, {company.address.line2}, {company.address.city}
              </li>
              <li>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-skyan-300">
                  <Phone size={15} className="text-skyan-300/70" /> {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 break-all hover:text-skyan-300">
                  <Mail size={15} className="shrink-0 text-skyan-300/70" /> {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-skyan-400/10 pt-6 sm:flex-row">
          <p className="text-center text-xs text-mist/40 sm:text-left">
            © {new Date().getFullYear()} {company.companyName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-mist/40">
            <Link to="/privacy-policy" className="hover:text-skyan-300">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-skyan-300">Terms & Conditions</Link>
            <Link to="/cookie-policy" className="hover:text-skyan-300">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
