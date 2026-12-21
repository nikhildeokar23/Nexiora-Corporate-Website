import { motion } from "framer-motion";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import Careers from "../components/Careers";
import CTA from "../components/CTA";
import { benefits } from "../data/careers";

const CareersPage = () => {
  return (
    <>
      <SEO
        title="Careers"
        description="Explore careers and internships at NEXIORA. Join a team building AI, software and cloud solutions."
        path="/careers"
      />
      <PageHero
        eyebrow="Careers"
        title="Grow with us."
        subtitle="Join a team that believes great technology begins with great people."
      />

      <section className="bg-midnight-950 py-16">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-6 text-center text-sm text-mist/70"
              >
                {b}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Careers />
      <CTA />
    </>
  );
};

export default CareersPage;
