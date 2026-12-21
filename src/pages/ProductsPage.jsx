import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import Products from "../components/Products";
import Projects from "../components/Projects";
import CTA from "../components/CTA";

const ProductsPage = () => {
  return (
    <>
      <SEO
        title="Products"
        description="Discover NEXIORA BUSINESS SUITE, a sample integrated business management platform by NEXIORA."
        path="/products"
      />
      <PageHero
        eyebrow="Our Products"
        title="Software we build, refine and stand behind."
        subtitle="A look at our own platform, alongside case studies from client engagements."
      />
      <Products />
      <Projects />
      <CTA />
    </>
  );
};

export default ProductsPage;
