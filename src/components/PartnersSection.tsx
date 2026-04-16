import { ShieldCheck } from "lucide-react";

const brands = ["Waaree", "Adani Solar", "Trina Solar", "Sungrow", "Luminous", "Vikram Solar"];

const certifications = [
  "MNRE Certified",
  "ISO Compliant",
  "Local Compliance",
];

const PartnersSection = () => (
  <section className="py-16 bg-muted/50">
    <div className="container mx-auto px-4 lg:px-8 text-center">
      <h2 className="font-heading text-2xl font-bold text-foreground mb-8">Trusted Partner Brands</h2>
      <div className="flex flex-wrap justify-center gap-8 mb-12">
        {brands.map((b) => (
          <span key={b} className="font-heading text-lg font-bold text-muted-foreground/60 hover:text-foreground transition-colors">
            {b}
          </span>
        ))}
      </div>

      <h3 className="font-heading text-xl font-bold text-foreground mb-4">Certifications & Compliance</h3>
      <div className="flex flex-wrap justify-center gap-6">
        {certifications.map((c) => (
          <span key={c} className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" /> {c}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default PartnersSection;
