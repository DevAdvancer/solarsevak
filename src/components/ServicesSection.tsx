import { Home, Building2, Building, Package, FileText, Lightbulb, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  {
    icon: Home,
    title: "Residential Solar",
    desc: "Power your home with clean energy. Save up to 90% on electricity bills with our rooftop solar solutions designed for Indian homes.",
    href: "/services#residential",
  },
  {
    icon: Building2,
    title: "Commercial Solar",
    desc: "Reduce operational costs for your business. We design and install high-capacity solar plants for offices, factories, and warehouses.",
    href: "/services#commercial",
  },
  {
    icon: Building,
    title: "Housing Society Solar",
    desc: "Go solar as a community. Shared rooftop systems for apartments and housing societies with net metering benefits.",
    href: "/services#society",
  },
  {
    icon: Package,
    title: "Solar Panel & Inverter Supply",
    desc: "Premium solar panels and inverters from top brands like Waaree, Adani, Trina, and Sungrow at competitive prices.",
    href: "/products",
  },
  {
    icon: FileText,
    title: "Subsidy Assistance",
    desc: "We handle the complete subsidy application process under PM Surya Ghar and state schemes so you get maximum savings.",
    href: "/services#subsidy",
  },
  {
    icon: Lightbulb,
    title: "Project Consulting",
    desc: "Expert feasibility studies, system design, and ROI analysis to help you make informed solar investment decisions.",
    href: "/services#consulting",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-20 bg-muted/50">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-extrabold text-foreground"
        >
          Our Solar Services
        </motion.h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          End-to-end solar solutions for every need — from consultation to installation and beyond
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
          >
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 mb-4 group-hover:bg-primary transition-colors duration-300">
              <s.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            <Link to={s.href} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              Learn More <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
