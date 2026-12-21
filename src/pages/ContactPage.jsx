import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import Contact from "../components/Contact";

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with NEXIORA for software development, AI, cloud and digital transformation projects."
        path="/contact"
      />
      <PageHero
        eyebrow="Get In Touch"
        title="Let's build the future together."
        subtitle="Tell us about your project and our team will get back to you within one business day."
      />
      <Contact />
    </>
  );
};

export default ContactPage;
