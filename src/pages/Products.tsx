import { motion } from "framer-motion";
import { Sun, Battery, Gauge, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";

const categories = [
  {
    title: "Solar Panels",
    icon: Sun,
    products: [
      { name: "Waaree 545W Mono PERC", type: "Monocrystalline", efficiency: "21.5%", warranty: "25 Years" },
      { name: "Adani 540W Bifacial", type: "Bifacial", efficiency: "21.8%", warranty: "25 Years" },
      { name: "Trina Solar 550W Vertex", type: "Monocrystalline", efficiency: "21.6%", warranty: "25 Years" },
      { name: "Vikram Solar 545W Somera", type: "Mono PERC", efficiency: "21.3%", warranty: "25 Years" },
    ],
  },
  {
    title: "Inverters",
    icon: Battery,
    products: [
      { name: "Sungrow 5kW String Inverter", type: "String Inverter", efficiency: "98.4%", warranty: "10 Years" },
      { name: "Growatt 10kW Hybrid", type: "Hybrid Inverter", efficiency: "97.6%", warranty: "10 Years" },
      { name: "Luminous 3kW NXI", type: "Solar Inverter", efficiency: "97.0%", warranty: "7 Years" },
      { name: "Fronius Symo 15kW", type: "Three Phase", efficiency: "98.1%", warranty: "10 Years" },
    ],
  },
  {
    title: "Mounting Structures",
    icon: Gauge,
    products: [
      { name: "GI Rooftop Mount Kit", type: "Tin Roof", efficiency: "N/A", warranty: "15 Years" },
      { name: "Aluminium Rail System", type: "RCC Roof", efficiency: "N/A", warranty: "20 Years" },
      { name: "Ground Mount Structure", type: "Open Land", efficiency: "N/A", warranty: "15 Years" },
    ],
  },
];

const Products = () => (
  <PageLayout>
    <section className="bg-hero-gradient py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-extrabold text-foreground"
        >
          Our <span className="text-gradient-primary">Products</span>
        </motion.h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Premium solar panels, inverters, and accessories from India's most trusted brands
        </p>
      </div>
    </section>

    {categories.map((cat, ci) => (
      <section key={cat.title} className={ci % 2 === 0 ? "py-16" : "py-16 bg-muted/50"}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-cta-gradient">
              <cat.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-foreground">{cat.title}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cat.products.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
              >
                <div className="flex items-center justify-center h-20 w-full rounded-lg bg-primary/10 mb-4 group-hover:bg-primary transition-colors duration-300">
                  <cat.icon className="h-10 w-10 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-sm mb-2">{p.name}</h3>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>Type: <span className="text-foreground font-medium">{p.type}</span></p>
                  {p.efficiency !== "N/A" && <p>Efficiency: <span className="text-solar-green font-medium">{p.efficiency}</span></p>}
                  <p className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-primary" /> Warranty: {p.warranty}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    ))}

    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <div className="rounded-2xl bg-cta-gradient p-10 lg:p-14">
          <h2 className="font-heading text-3xl font-extrabold text-primary-foreground mb-3">Need Bulk Pricing?</h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-6">
            We offer competitive rates for EPC contractors, distributors, and large-scale projects. Get in touch for a custom quote.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground gap-2">
              Request Bulk Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Products;
