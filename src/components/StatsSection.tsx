import { Users, Zap, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: Users, value: "150+", label: "EPC Partners", change: "+18%" },
  { icon: Zap, value: "600+", label: "MW Installed", change: "+12%" },
  { icon: MapPin, value: "60+", label: "Cities Covered", change: "+20%" },
  { icon: Star, value: "12k+", label: "Happy Customers", change: "+30%" },
];

const StatsSection = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs font-semibold text-primary">{s.change}</span>
            </div>
            <p className="font-heading text-3xl font-extrabold text-foreground">{s.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
