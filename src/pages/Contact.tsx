import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageLayout from "@/components/PageLayout";

const contactInfo = [
  { icon: Phone, title: "Phone", value: "+91 98765 43210", sub: "Mon-Sat, 9 AM - 7 PM IST" },
  { icon: Mail, title: "Email", value: "info@solarsevak.in", sub: "We respond within 24 hours" },
  { icon: MapPin, title: "Office", value: "Sector 63, Noida, UP 201301", sub: "By appointment only" },
  { icon: Clock, title: "Working Hours", value: "Mon - Sat: 9 AM - 7 PM", sub: "Sunday: Closed" },
];

const Contact = () => (
  <PageLayout>
    <section className="bg-hero-gradient py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-extrabold text-foreground"
        >
          Contact <span className="text-gradient-primary">Us</span>
        </motion.h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Ready to go solar? Get in touch and we'll help you find the perfect solution for your needs.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="font-heading text-2xl font-bold text-foreground">Get in Touch</h2>
            {contactInfo.map((c) => (
              <div key={c.title} className="flex items-start gap-3">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 flex-shrink-0">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground text-sm">{c.title}</p>
                  <p className="text-sm text-foreground">{c.value}</p>
                  <p className="text-xs text-muted-foreground">{c.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card p-6 lg:p-8 shadow-sm"
            >
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Full Name *" className="bg-background" />
                  <Input placeholder="Phone Number *" className="bg-background" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Email Address" type="email" className="bg-background" />
                  <Input placeholder="City" className="bg-background" />
                </div>
                <Select>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="What service are you interested in?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Residential Solar</SelectItem>
                    <SelectItem value="commercial">Commercial Solar</SelectItem>
                    <SelectItem value="society">Housing Society Solar</SelectItem>
                    <SelectItem value="supply">Panel & Inverter Supply</SelectItem>
                    <SelectItem value="subsidy">Subsidy Assistance</SelectItem>
                    <SelectItem value="consulting">Project Consulting</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea placeholder="Tell us more about your requirement..." className="bg-background min-h-[120px]" />
                <Button size="lg" className="bg-cta-gradient text-primary-foreground font-semibold shadow-md hover:opacity-90 gap-2 w-full sm:w-auto">
                  <Send className="h-4 w-4" /> Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    {/* Map placeholder */}
    <section className="pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="rounded-2xl bg-muted h-64 flex items-center justify-center border border-border">
          <div className="text-center">
            <MapPin className="h-10 w-10 text-primary/40 mx-auto mb-2" />
            <p className="text-muted-foreground text-sm">Solarsevak Office — Sector 63, Noida, Uttar Pradesh</p>
          </div>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Contact;
