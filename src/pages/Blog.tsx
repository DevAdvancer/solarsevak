import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";

const posts = [
  {
    title: "PM Surya Ghar Yojana 2026: Complete Guide to Solar Subsidies",
    excerpt: "Everything you need to know about the government's latest solar subsidy scheme — eligibility, benefits, and how to apply through Solarsevak.",
    category: "Government Schemes",
    date: "April 10, 2026",
    readTime: "8 min read",
  },
  {
    title: "Mono PERC vs Bifacial Panels: Which is Best for Your Rooftop?",
    excerpt: "A detailed comparison of the two most popular solar panel technologies in India, their pros, cons, and best use cases.",
    category: "Technology",
    date: "April 5, 2026",
    readTime: "6 min read",
  },
  {
    title: "How Net Metering Works and Why It Saves You More Money",
    excerpt: "Net metering lets you sell excess solar power back to the grid. Learn how it works and how to maximize your savings.",
    category: "Solar Basics",
    date: "March 28, 2026",
    readTime: "5 min read",
  },
  {
    title: "Top 5 Solar Inverter Brands in India — 2026 Edition",
    excerpt: "Comparing Sungrow, Growatt, Fronius, Luminous, and Delta inverters on performance, warranty, and value for money.",
    category: "Products",
    date: "March 20, 2026",
    readTime: "7 min read",
  },
  {
    title: "Solar for Housing Societies: A Step-by-Step Implementation Guide",
    excerpt: "From proposal to installation — how to get your housing society to adopt solar energy with maximum ROI.",
    category: "Guides",
    date: "March 12, 2026",
    readTime: "10 min read",
  },
  {
    title: "Understanding Solar ROI: How Long Until Your System Pays for Itself?",
    excerpt: "Calculate the payback period for your solar installation and understand the financial benefits over 25 years.",
    category: "Finance",
    date: "March 5, 2026",
    readTime: "6 min read",
  },
];

const Blog = () => (
  <PageLayout>
    <section className="bg-hero-gradient py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-extrabold text-foreground"
        >
          Blog & <span className="text-gradient-primary">Updates</span>
        </motion.h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Stay updated with the latest in solar energy — guides, technology, government schemes, and industry news
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-xl border border-border bg-card shadow-sm hover:shadow-md hover:border-primary/30 transition-all overflow-hidden"
            >
              <div className="h-40 bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <Tag className="h-12 w-12 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {post.category}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Blog;
