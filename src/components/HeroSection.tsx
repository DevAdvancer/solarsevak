import { ArrowRight, CheckCircle2, ShieldCheck, Award, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";

const badges = [
  { icon: ShieldCheck, label: "MNRE Approved" },
  { icon: Award, label: "25-Year Warranty" },
  { icon: ShieldCheck, label: "ISO 9001:2015" },
];

const trustPoints = [
  "3,000+ Happy Customers",
  "100% Subsidy Guidance",
  "24-Hour Response",
  "Pan-India Service",
];

const HeroSection = () => {
  return (
    <section className="bg-hero-gradient py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-5 py-2 text-sm font-semibold text-primary-foreground shadow-md">
            <Zap className="h-4 w-4" /> India's Trusted Solar Installation Partner
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground">
            Powering Homes & Businesses with{" "}
            <span className="text-gradient-primary">Clean, Affordable Energy</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Switch to solar and save up to 90% on electricity bills. Solarsevak connects you with certified EPC partners and top-quality solar products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-6"
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-accent text-accent" />
            ))}
            <span className="ml-1 text-sm font-semibold text-foreground">4.9/5</span>
            <span className="text-sm text-muted-foreground">(3,000+ reviews)</span>
          </div>
          {badges.map((b) => (
            <span key={b.label} className="flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              <b.icon className="h-3.5 w-3.5 text-primary" /> {b.label}
            </span>
          ))}
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mt-5">
          {trustPoints.map((tp) => (
            <span key={tp} className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-solar-green" /> {tp}
            </span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 mx-auto max-w-3xl rounded-2xl border border-border bg-card p-6 lg:p-8 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center justify-center h-9 w-9 rounded-full bg-cta-gradient">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <h2 className="font-heading text-xl font-bold text-foreground">Get Your Free Solar Quote</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-5">Start saving with solar today — Get personalized quotes in 24 hours</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Select>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Service Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="residential">Residential Solar</SelectItem>
                <SelectItem value="commercial">Commercial Solar</SelectItem>
                <SelectItem value="society">Housing Society</SelectItem>
                <SelectItem value="supply">Panel & Inverter Supply</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Full Name" className="bg-background" />
            <Input placeholder="Phone Number" className="bg-background" />
            <Input placeholder="City" className="bg-background" />
          </div>

          <div className="mt-4 flex justify-center">
            <Button size="lg" className="bg-cta-gradient text-primary-foreground font-semibold shadow-md hover:opacity-90 transition-opacity gap-2 px-8">
              Get Your Free Solar Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <Link to="/services">
            <Button variant="outline" size="lg" className="gap-2 font-semibold border-primary/30 text-primary hover:bg-secondary">
              View All Services <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
