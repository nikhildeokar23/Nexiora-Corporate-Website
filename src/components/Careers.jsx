import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Briefcase, MapPin, ArrowRight } from "lucide-react";
import careers from "../data/careers";
import company from "../data/company";

const Careers = ({ limit }) => {
  const list = limit ? careers.slice(0, limit) : careers;
  return (
    <section className="relative bg-midnight-900 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-mist sm:text-4xl">
            GROW <span className="gradient-text">WITH US.</span>
          </h2>
          <p className="mt-4 text-mist/60">
            Join a team that believes great technology begins with great people.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {list.map((job, i) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: (i % 2) * 0.08 }}
              className="flex items-center justify-between rounded-2xl border border-skyan-400/10 bg-midnight-800/40 px-6 py-5"
            >
              <div>
                <h3 className="font-display font-semibold text-mist">{job.title}</h3>
                <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-mist/50">
                  <span className="inline-flex items-center gap-1">
                    <Briefcase size={12} /> {job.type}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} /> {job.location}
                  </span>
                </div>
              </div>
              <ArrowRight size={18} className="shrink-0 text-skyan-300" />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-midnight-950 transition-transform hover:scale-105"
          >
            View Open Positions
          </Link>
          <a
            href={`mailto:${company.careersEmail}`}
            className="inline-flex items-center gap-2 rounded-full border border-skyan-400/30 px-6 py-3 text-sm font-semibold text-mist hover:border-skyan-300 hover:text-skyan-300"
          >
            Send Your Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Careers;
