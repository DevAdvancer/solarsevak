import PageLayout from "@/components/PageLayout";

const Terms = () => (
  <PageLayout>
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground mb-8">Terms of Service</h1>
        <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
          <p><strong className="text-foreground">Effective Date:</strong> January 1, 2026</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">1. Acceptance of Terms</h2>
          <p>By accessing and using the Solarsevak website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">2. Services Provided</h2>
          <p>Solarsevak acts as a platform connecting customers with certified solar EPC (Engineering, Procurement, and Construction) partners. We facilitate solar system consultation, installation coordination, product supply, and subsidy assistance. Actual installation work is performed by our registered EPC partners.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">3. User Responsibilities</h2>
          <p>Users must provide accurate information when submitting enquiries or signing up for services. You are responsible for ensuring that your property is suitable for solar installation and that you have necessary permissions from property owners or housing societies.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">4. Quotations & Pricing</h2>
          <p>All quotes provided through our platform are estimates and may vary based on site survey findings. Final pricing will be confirmed after a physical site assessment by the assigned EPC partner. Prices are subject to change based on market conditions and government subsidy availability.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">5. Warranty & Support</h2>
          <p>Product warranties are provided by the respective manufacturers. Installation warranties are provided by the EPC partner. Solarsevak facilitates warranty claims but is not directly liable for product defects or installation issues.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">6. Limitation of Liability</h2>
          <p>Solarsevak shall not be liable for any indirect, incidental, or consequential damages arising from the use of our platform or services. Our total liability shall not exceed the service fees paid to Solarsevak.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">7. Governing Law</h2>
          <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Noida, Uttar Pradesh.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">8. Contact</h2>
          <p>For any questions regarding these terms, contact us at <span className="text-primary">legal@solarsevak.in</span></p>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Terms;
