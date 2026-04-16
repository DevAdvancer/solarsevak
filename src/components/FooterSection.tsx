import { Link } from "react-router-dom";
import { Sun, Mail, MapPin, Phone } from "lucide-react";

const socialIcons = [
  { label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { label: "Twitter", path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
  { label: "LinkedIn", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" },
  { label: "Instagram", path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" },
];

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/about#careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  Services: [
    { label: "Residential Solar", href: "/services#residential" },
    { label: "Commercial Solar", href: "/services#commercial" },
    { label: "Housing Society", href: "/services#society" },
    { label: "Panel & Inverter Supply", href: "/products" },
    { label: "Subsidy Assistance", href: "/services#subsidy" },
    { label: "Financing Options", href: "/services#financing" },
  ],
  Resources: [
    { label: "Projects", href: "/projects" },
    { label: "Products", href: "/products" },
    { label: "Blog", href: "/blog" },
    { label: "Updates", href: "/blog" },
  ],
};

const cities = {
  "Delhi NCR": ["Delhi", "Noida", "Gurgaon", "Faridabad", "Greater Noida"],
  "North India": ["Lucknow", "Chandigarh", "Dehradun", "Varanasi", "Jaipur"],
  "West India": ["Mumbai", "Pune", "Ahmedabad", "Surat", "Indore"],
  "South India": ["Bangalore", "Chennai", "Hyderabad", "Coimbatore", "Kochi"],
  "East India": ["Kolkata", "Bhubaneswar", "Patna", "Guwahati", "Ranchi"],
};

const FooterSection = () => (
  <footer className="bg-dark-section pt-16 pb-8">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <img src="/icon.png" alt="Solarsevak Logo" className="h-20 w-20 object-contain" />
            <span className="font-heading text-xl font-extrabold text-primary-foreground">
              Solar<span className="text-primary">sevak</span>
            </span>
          </div>
          <p className="text-sm text-primary-foreground/60 leading-relaxed mb-5 max-w-sm">
            Making solar energy accessible, affordable, and available across every city in India. Join the clean energy revolution today.
          </p>
          <div className="flex gap-3">
            {socialIcons.map((s, i) => (
              <a key={i} href="#" className="flex items-center justify-center h-9 w-9 rounded-full border border-primary-foreground/20 text-primary-foreground/50 hover:text-primary hover:border-primary transition-colors">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">{title}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-primary-foreground/50 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Cities */}
      <div className="border-t border-primary-foreground/10 pt-10 mb-10">
        <h3 className="font-heading text-xl font-bold text-primary-foreground text-center mb-6">
          Our Solar Footprint Across India
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {Object.entries(cities).map(([region, cityList]) => (
            <div key={region}>
              <h4 className="font-heading font-bold text-primary text-sm mb-2">{region}</h4>
              <ul className="space-y-1">
                {cityList.map((c) => (
                  <li key={c} className="text-xs text-primary-foreground/50">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-primary-foreground/40">
          © 2026 Solarsevak Private Limited. All rights reserved.
        </p>
        <div className="flex gap-4">
          {[
            { label: "Terms of Service", href: "/terms" },
            { label: "Privacy Policy", href: "/privacy" },
          ].map((t) => (
            <Link key={t.label} to={t.href} className="text-xs text-primary-foreground/40 hover:text-primary transition-colors">{t.label}</Link>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default FooterSection;
