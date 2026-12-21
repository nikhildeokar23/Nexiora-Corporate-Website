import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import company from "../data/company";

const Terms = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Terms & Conditions for NEXIORA"
        path="/terms"
      />
      <PageHero eyebrow="Legal" title="Terms & Conditions" subtitle="Last updated: January 2026" />
      <section className="bg-midnight-950 py-16">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-sm leading-relaxed text-mist/65 md:px-8">
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">1. Acceptance of Terms</h2>
            <p>
              This is sample Terms & Conditions content for {company.companyName}. Replace with
              terms reviewed by your legal counsel prior to launch. By using this website you
              agree to these terms.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">2. Use of Website</h2>
            <p>
              Content on this website is provided for general informational purposes about our
              services and is subject to change without notice.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">3. Intellectual Property</h2>
            <p>
              All trademarks, logos and content on this site remain the property of{" "}
              {company.companyName} unless otherwise stated.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">4. Limitation of Liability</h2>
            <p>
              We are not liable for any indirect or consequential loss arising from use of this
              website or reliance on its content.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">5. Contact</h2>
            <p>
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${company.email}`} className="text-skyan-300">{company.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Terms;
