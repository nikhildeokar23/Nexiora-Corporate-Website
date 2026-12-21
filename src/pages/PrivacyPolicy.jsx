import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import company from "../data/company";

const LegalLayout = ({ children }) => (
  <section className="bg-midnight-950 py-16">
    <div className="mx-auto max-w-3xl px-5 md:px-8 prose-legal">
      <div className="space-y-8 text-sm leading-relaxed text-mist/65 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-mist [&_h2]:mb-3 [&_p]:mb-0">
        {children}
      </div>
    </div>
  </section>
);

const PrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for NEXIORA"
        path="/privacy-policy"
      />
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated: January 2026" />
      <LegalLayout>
        <div>
          <h2>1. Overview</h2>
          <p>
            This is a sample Privacy Policy for {company.companyName}. Replace this content with
            policy language reviewed by your legal counsel before launch.
          </p>
        </div>
        <div>
          <h2>2. Information We Collect</h2>
          <p>
            We may collect information you submit through our contact form, such as your name,
            email address, phone number, company name and project details.
          </p>
        </div>
        <div>
          <h2>3. How We Use Information</h2>
          <p>
            Information submitted is used solely to respond to enquiries and evaluate potential
            engagements. We do not sell personal information to third parties.
          </p>
        </div>
        <div>
          <h2>4. Data Security</h2>
          <p>
            We take reasonable technical and organizational measures to protect submitted data,
            but no method of transmission over the internet is completely secure.
          </p>
        </div>
        <div>
          <h2>5. Contact</h2>
          <p>
            For questions about this policy, contact us at{" "}
            <a href={`mailto:${company.email}`} className="text-skyan-300">
              {company.email}
            </a>
            .
          </p>
        </div>
      </LegalLayout>
    </>
  );
};

export default PrivacyPolicy;
