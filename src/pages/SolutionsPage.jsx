import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import Solutions from "../components/Solutions";
import Industries from "../components/Industries";
import WhyChooseUs from "../components/WhyChooseUs";
import CTA from "../components/CTA";

const SolutionsPage = () => {
  return (
    <>
      <SEO
        title="Solutions"
        description="Smart, purpose-built business solutions from NEXIORA — automation, CRM, ERP, analytics and more."
        path="/solutions"
      />
      <PageHero
        eyebrow="Business Solutions"
        title="Smart solutions for modern business."
        subtitle="Purpose-built systems for the operational problems generic software doesn't solve."
      />
      <Solutions />
      <Industries />
      <WhyChooseUs />
      <CTA />
    </>
  );
};

export default SolutionsPage;
