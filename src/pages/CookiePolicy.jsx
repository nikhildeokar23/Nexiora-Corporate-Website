import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import company from "../data/company";

const CookiePolicy = () => {
  return (
    <>
      <SEO
        title="Cookie Policy"
        description="Cookie Policy for NEXIORA"
        path="/cookie-policy"
      />
      <PageHero eyebrow="Legal" title="Cookie Policy" subtitle="Last updated: January 2026" />
      <section className="bg-midnight-950 py-16">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-sm leading-relaxed text-mist/65 md:px-8">
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">1. What Are Cookies</h2>
            <p>
              This is sample Cookie Policy content for {company.companyName}. Cookies are small
              text files stored on your device that help websites function and understand usage.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">2. How We Use Cookies</h2>
            <p>
              This website currently does not set analytics or marketing cookies by default.
              Replace this section once analytics, marketing pixels or preference cookies are
              integrated.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">3. Managing Cookies</h2>
            <p>
              Most browsers allow you to refuse or delete cookies through their settings. Doing
              so may affect certain website functionality.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-mist">4. Contact</h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${company.email}`} className="text-skyan-300">{company.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CookiePolicy;
