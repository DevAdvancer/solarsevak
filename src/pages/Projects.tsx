import { motion } from "framer-motion";
import { MapPin, Zap, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/PageLayout";

const projects = [
  { title: "Mehta Industries — 500kW Rooftop", location: "Pune, Maharashtra", capacity: "500 kW", type: "Commercial", date: "March 2026", desc: "Large-scale rooftop installation for a manufacturing plant, reducing annual electricity costs by ₹45 lakhs." },
  { title: "Green Valley Society — 200kW", location: "Bangalore, Karnataka", capacity: "200 kW", type: "Housing Society", date: "January 2026", desc: "Community solar project for 120 apartments with shared net metering and 30% common area savings." },
  { title: "Sharma Residence — 10kW", location: "Delhi NCR", capacity: "10 kW", type: "Residential", date: "February 2026", desc: "Premium residential installation with battery backup, eliminating monthly electricity bills completely." },
  { title: "TechPark Office Complex — 1MW", location: "Hyderabad, Telangana", capacity: "1 MW", type: "Commercial", date: "December 2025", desc: "One of our largest projects — open-access solar for a 5-building tech campus, offsetting 80% of grid consumption." },
  { title: "Sunrise Apartments — 150kW", location: "Chennai, Tamil Nadu", capacity: "150 kW", type: "Housing Society", date: "November 2025", desc: "Rooftop solar with smart monitoring for 80 residential units, fully subsidized under state scheme." },
  { title: "Patel Farm — 50kW Ground Mount", location: "Ahmedabad, Gujarat", capacity: "50 kW", type: "Agricultural", date: "October 2025", desc: "Ground-mounted solar for irrigation pumping, reducing diesel dependency by 100%." },
];

const Projects = () => (
  <PageLayout>
    <section className="bg-hero-gradient py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-extrabold text-foreground"
        >
          Our <span className="text-gradient-primary">Projects</span>
        </motion.h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Real-world solar installations delivering savings and sustainability across India
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                  {p.type}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground"><Calendar className="h-3 w-3" /> {p.date}</span>
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-primary" /> {p.location}</span>
                <span className="flex items-center gap-1"><Zap className="h-3.5 w-3.5 text-accent" /> {p.capacity}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/contact">
            <Button size="lg" className="bg-cta-gradient text-primary-foreground gap-2">
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Projects;
