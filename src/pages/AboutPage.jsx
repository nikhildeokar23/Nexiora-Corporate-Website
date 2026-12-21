import { motion } from "framer-motion";
import { Target, Eye, Sparkles, ShieldCheck, Gem, TrendingUp } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import company from "../data/company";
import { values } from "../data/product";

const icons = [Sparkles, ShieldCheck, Gem, TrendingUp];

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about NEXIORA — our story, mission, vision and the values driving our software and AI solutions."
        path="/about"
      />
      <PageHero
        eyebrow="About Nexiora"
        title="Where an idea becomes infrastructure."
        subtitle={company.description}
      />

      <section className="bg-midnight-950 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 md:grid-cols-2 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-8"
          >
            <Target className="text-skyan-300" size={26} />
            <h2 className="mt-4 font-display text-xl font-semibold text-mist">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist/60">
              To help businesses of every size adopt technology that is scalable, secure and
              genuinely useful — engineered around real operations, not assumptions.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-8"
          >
            <Eye className="text-skyan-300" size={26} />
            <h2 className="mt-4 font-display text-xl font-semibold text-mist">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist/60">
              To become one of India's most trusted technology partners for startups, SMEs and
              enterprises building for a global market.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-midnight-900 py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="text-center font-display text-3xl font-bold text-mist">
            Our <span className="gradient-text">Values</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-7 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient text-midnight-950">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 font-display font-semibold text-mist">{v.title}</h3>
                  <p className="mt-2 text-sm text-mist/55">{v.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};

export default AboutPage;
