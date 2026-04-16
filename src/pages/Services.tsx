import { motion } from "framer-motion";
import { Home, Building2, Building, Package, FileText, Lightbulb, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";

const services = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Solar",
    desc: "Power your home with clean energy. Save up to 90% on electricity bills with our rooftop solar solutions designed for Indian homes.",
    features: ["On-grid & off-grid systems", "Net metering setup", "Government subsidy assistance", "5kW to 20kW capacity", "25-year panel warranty"],
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Solar",
    desc: "Reduce operational costs for your business. We design and install high-capacity solar plants for offices, factories, and warehouses.",
    features: ["50kW to 5MW capacity", "Accelerated depreciation benefits", "Power Purchase Agreements", "Custom system design", "O&M support included"],
  },
  {
    id: "society",
    icon: Building,
    title: "Housing Society Solar",
    desc: "Go solar as a community. Shared rooftop systems for apartments and housing societies with net metering benefits.",
    features: ["Common area power generation", "Individual unit metering", "Society-wide cost savings", "MNRE compliant installation", "Group financing available"],
  },
  {
    id: "supply",
    icon: Package,
    title: "Solar Panel & Inverter Supply",
    desc: "Premium solar panels and inverters from top brands at competitive prices. Bulk and retail supply across India.",
    features: ["Tier-1 branded products", "Bulk pricing available", "Pan-India delivery", "Quality certified products", "Extended warranty options"],
  },
  {
    id: "subsidy",
    icon: FileText,
    title: "Subsidy Assistance",
    desc: "We handle the complete subsidy application process under PM Surya Ghar and state schemes so you get maximum savings.",
    features: ["PM Surya Ghar scheme", "State-level subsidies", "Documentation support", "Application tracking", "Up to 40% subsidy benefit"],
  },
  {
    id: "consulting",
    icon: Lightbulb,
    title: "Project Consulting & Design",
    desc: "Expert feasibility studies, system design, and ROI analysis to help you make informed solar investment decisions.",
    features: ["Site assessment", "Shadow analysis", "ROI calculation", "System sizing", "Detailed project reports"],
  },
];

const Services = () => (
  <PageLayout>
    <section className="bg-hero-gradient py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-extrabold text-foreground"
        >
          Our <span className="text-gradient-primary">Services</span>
        </motion.h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          End-to-end solar solutions for every need — from consultation to installation and lifetime maintenance
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8 space-y-12">
        {services.map((s, i) => (
          <motion.div
            key={s.id}
            id={s.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-cta-gradient">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground">{s.title}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
              <Link to="/contact">
                <Button className="bg-cta-gradient text-primary-foreground gap-2">
                  Get Quote <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className={`rounded-xl border border-border bg-card p-6 shadow-sm ${i % 2 === 1 ? "md:order-1" : ""}`}>
              <h3 className="font-heading font-bold text-foreground mb-4">Key Features</h3>
              <ul className="space-y-3">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-solar-green flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Services;
