import PageLayout from "@/components/PageLayout";

const Privacy = () => (
  <PageLayout>
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground mb-8">Privacy Policy</h1>
        <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
          <p><strong className="text-foreground">Effective Date:</strong> January 1, 2026</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">1. Information We Collect</h2>
          <p>We collect information you provide directly, including your name, phone number, email address, city, and details about your solar requirements when you submit a quote request or contact us.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">2. How We Use Your Information</h2>
          <p>Your information is used to: (a) connect you with qualified EPC partners in your area, (b) provide personalized solar quotes, (c) assist with subsidy applications, (d) send relevant updates about solar energy and our services, and (e) improve our platform and services.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">3. Information Sharing</h2>
          <p>We share your contact details and requirement information with our verified EPC partners to fulfill your service request. We do not sell your personal information to third parties for marketing purposes.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">4. Data Security</h2>
          <p>We implement industry-standard security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">5. Cookies</h2>
          <p>Our website uses cookies to improve user experience, analyze traffic, and personalize content. You can control cookie settings through your browser preferences.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">6. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal data. To exercise these rights, contact us at <span className="text-primary">privacy@solarsevak.in</span>.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">7. Updates to This Policy</h2>
          <p>We may update this policy from time to time. Changes will be posted on this page with an updated effective date.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">8. Contact</h2>
          <p>For privacy-related inquiries, contact us at <span className="text-primary">privacy@solarsevak.in</span></p>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Privacy;
