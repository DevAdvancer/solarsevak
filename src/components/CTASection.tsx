import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="rounded-2xl bg-dark-section p-10 lg:p-16 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
          Are You a Solar EPC Contractor?
        </h2>
        <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
          Join Solarsevak's network of certified EPC partners. Get access to verified leads, premium solar products at best prices, and grow your business with India's fastest-growing solar platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/contact">
            <Button size="lg" className="bg-cta-gradient text-primary-foreground font-semibold shadow-md hover:opacity-90 gap-2">
              Become a Partner <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/about">
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
