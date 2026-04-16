import { motion } from "framer-motion";
import { Target, Eye, Users, Award, ShieldCheck, Lightbulb, Heart, Globe } from "lucide-react";
import PageLayout from "@/components/PageLayout";

const values = [
  { icon: Heart, title: "Customer First", desc: "Every decision we make puts our customers' needs at the center." },
  { icon: ShieldCheck, title: "Quality Assurance", desc: "We partner only with certified EPC contractors and tier-1 product brands." },
  { icon: Lightbulb, title: "Innovation", desc: "Constantly adopting the latest solar technology for maximum efficiency." },
  { icon: Globe, title: "Sustainability", desc: "Committed to making India's energy future clean and green." },
];

const team = [
  { name: "Rajendra Sharma", role: "Founder & CEO", desc: "15+ years in renewable energy sector" },
  { name: "Priya Kapoor", role: "Head of Operations", desc: "Ex-Tata Power, solar project management expert" },
  { name: "Arjun Patel", role: "CTO", desc: "Building technology to simplify solar adoption" },
  { name: "Meera Iyer", role: "Head of Partnerships", desc: "Growing our EPC network across India" },
];

const About = () => (
  <PageLayout>
    {/* Hero */}
    <section className="bg-hero-gradient py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-extrabold text-foreground"
        >
          About <span className="text-gradient-primary">Solarsevak</span>
        </motion.h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          We're on a mission to make solar energy accessible to every home and business in India. Founded in 2020, Solarsevak has grown into one of India's most trusted solar platforms.
        </p>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8 grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-border bg-card p-8 shadow-sm"
        >
          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-cta-gradient mb-4">
            <Target className="h-6 w-6 text-primary-foreground" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            To accelerate India's transition to solar energy by connecting homeowners and businesses with the best EPC partners, products, and financing — making the switch to solar simple, affordable, and reliable.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-border bg-card p-8 shadow-sm"
        >
          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-green-gradient mb-4">
            <Eye className="h-6 w-6 text-primary-foreground" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Our Vision</h2>
          <p className="text-muted-foreground leading-relaxed">
            To become India's #1 solar energy platform, enabling 1 million homes to go solar by 2030 and contributing to a cleaner, greener, and more sustainable India for future generations.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Values */}
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-heading text-3xl font-extrabold text-foreground text-center mb-10">Our Core Values</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary mx-auto mb-4">
                <v.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section id="careers" className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-heading text-3xl font-extrabold text-foreground text-center mb-10">Leadership Team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary mx-auto mb-4">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-foreground">{t.name}</h3>
              <p className="text-sm text-primary font-medium">{t.role}</p>
              <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-16 bg-dark-section">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { value: "150+", label: "EPC Partners" },
            { value: "600+ MW", label: "Installed Capacity" },
            { value: "60+", label: "Cities" },
            { value: "12,000+", label: "Happy Customers" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-heading text-3xl md:text-4xl font-extrabold text-primary-foreground">{s.value}</p>
              <p className="text-sm text-primary-foreground/60 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default About;
