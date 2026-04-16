import { Star, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Solarsevak made the entire process seamless — from subsidy paperwork to installation. Our factory's electricity bill dropped by 85%!",
    name: "Vikram Mehta",
    role: "Manufacturing Unit, Pune",
    company: "Mehta Industries",
  },
  {
    quote: "Outstanding service! The team was professional and the installation was completed in just 3 days. Already seeing huge savings on our bills.",
    name: "Anita Desai",
    role: "Residential Customer, Delhi",
    company: "HomeOwner",
  },
  {
    quote: "We installed solar across our entire housing society through Solarsevak. The financing options and after-sales support have been excellent.",
    name: "Suresh Nair",
    role: "Housing Society, Bangalore",
    company: "Green Valley Apartments",
  },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="py-20 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-extrabold text-foreground"
        >
          Trusted by Thousands
        </motion.h2>
        <p className="mt-3 text-muted-foreground">See what our customers say about their solar journey</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic leading-relaxed mb-5">"{t.quote}"</p>
            <div className="border-t border-border pt-4 flex items-center gap-3">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-heading font-bold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
                <p className="text-xs font-medium text-primary">{t.company}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
