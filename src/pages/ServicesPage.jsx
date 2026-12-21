import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import Services from "../components/Services";
import Technologies from "../components/Technologies";
import Process from "../components/Process";
import CTA from "../components/CTA";

const ServicesPage = () => {
  return (
    <>
      <SEO
        title="Services"
        description="Explore NEXIORA' full range of software, AI, cloud and digital transformation services."
        path="/services"
      />
      <PageHero
        eyebrow="What We Do"
        title="Technology services built around your business, not a template."
        subtitle="From custom software to AI-driven automation, every engagement starts with understanding how your business actually runs."
      />
      <Services />
      <Technologies />
      <Process />
      <CTA />
    </>
  );
};

export default ServicesPage;
