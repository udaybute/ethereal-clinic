import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";

const footerLinks = {
  quickLinks: [
    { label: "Clinic Hours", href: "#hours" },
    { label: "Find a Doctor", href: "/find-a-doctor" },
    { label: "Services Overview", href: "/services" },
    { label: "Our Experts", href: "/our-experts" },
    { label: "Health Tips", href: "/health-tips" },
  ],
  support: [
    { label: "Contact Us", href: "#contact" },
    { label: "Patient Portal", href: "#portal" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
    { label: "Accessibility", href: "#accessibility" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#f3f4f5] border-t border-[#e7e8e9]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00478d] to-[#005eb8] flex items-center justify-center shadow">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2C8 2 4 5 4 8.5C4 10.433 5.79 12 8 12C10.21 12 12 10.433 12 8.5C12 5 8 2 8 2Z"
                    fill="white"
                    opacity="0.9"
                  />
                  <rect x="7" y="11" width="2" height="3" rx="1" fill="white" />
                </svg>
              </div>
              <span className="font-manrope font-bold text-[#00478d] text-base">
                Ethereal Clinic
              </span>
            </div>
            <p className="text-sm text-[#424752] leading-relaxed mb-6 max-w-xs">
              Redefining clinical excellence through architectural serenity and
              medical precision. Your health, elevated.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+1234567890"
                className="flex items-center gap-2.5 text-sm text-[#424752] hover:text-[#00478d] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#d6e3ff]/60 flex items-center justify-center group-hover:bg-[#d6e3ff] transition-colors">
                  <Phone size={14} className="text-[#00478d]" />
                </div>
                (123) 456-7890
              </a>
              <a
                href="mailto:hello@etherealclinic.com"
                className="flex items-center gap-2.5 text-sm text-[#424752] hover:text-[#00478d] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#d6e3ff]/60 flex items-center justify-center group-hover:bg-[#d6e3ff] transition-colors">
                  <Mail size={14} className="text-[#00478d]" />
                </div>
                hello@etherealclinic.com
              </a>
              <div className="flex items-start gap-2.5 text-sm text-[#424752]">
                <div className="w-8 h-8 rounded-lg bg-[#d6e3ff]/60 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={14} className="text-[#00478d]" />
                </div>
                <span>
                  1200 Serenity Boulevard, Suite 400
                  <br />
                  Medical District, CA 90210
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-manrope font-bold text-xs uppercase tracking-widest text-[#00478d] mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#424752] hover:text-[#00478d] transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-manrope font-bold text-xs uppercase tracking-widest text-[#00478d] mb-5">
              Support
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#424752] hover:text-[#00478d] transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-manrope font-bold text-xs uppercase tracking-widest text-[#00478d] mb-5">
              Clinic Hours
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { day: "Mon – Fri", hours: "8:00 AM – 7:00 PM" },
                { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
                { day: "Sunday", hours: "10:00 AM – 3:00 PM" },
                { day: "Emergency", hours: "24 / 7" },
              ].map(({ day, hours }) => (
                <div key={day} className="flex items-center gap-2">
                  <Clock size={13} className="text-[#00478d] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#191c1d]">{day}</p>
                    <p className="text-xs text-[#424752]">{hours}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA chip */}
            <div className="mt-6 p-4 bg-gradient-to-br from-[#00478d] to-[#005eb8] rounded-2xl text-white">
              <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                Ready to visit?
              </p>
              <p className="text-sm font-semibold mb-3">
                Book your consultation today.
              </p>
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/20 hover:bg-white/30 transition-colors px-3 py-1.5 rounded-lg"
              >
                Book Now <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#e7e8e9]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#727783]">
            © {new Date().getFullYear()} The Ethereal Clinic. Clinical Serenity
            Defined.
          </p>
          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "Sitemap"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-[#727783] hover:text-[#00478d] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
