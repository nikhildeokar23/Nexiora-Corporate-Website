import SEO from "../components/SEO";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Stats from "../components/Stats";
import About from "../components/About";
import Services from "../components/Services";
import Technologies from "../components/Technologies";
import Solutions from "../components/Solutions";
import Products from "../components/Products";
import WhyChooseUs from "../components/WhyChooseUs";
import Process from "../components/Process";
import Industries from "../components/Industries";
import Projects from "../components/Projects";
import Careers from "../components/Careers";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

const Home = () => {
  return (
    <>
      <SEO path="/" />
      <Hero />
      <div className="bg-midnight-950 py-10">
        <Marquee text="INNOVATE • BUILD • AUTOMATE • TRANSFORM • SCALE • IMPACT •" />
        <Marquee text="AI • CLOUD • SOFTWARE • DATA • GROWTH • NEXIORA •" reverse className="mt-4" />
      </div>
      <Stats />
      <About />
      <Services limit={9} />
      <Technologies />
      <Solutions limit={6} />
      <Products />
      <WhyChooseUs />
      <Process />
      <Industries />
      <Projects />
      <Careers limit={6} />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;
