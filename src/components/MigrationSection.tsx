import { motion } from "framer-motion";
import { migrationSteps } from "../data/mockData";

export default function MigrationSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[#1a3a2a] via-[#2E7D32] to-[#1a3a2a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, #98FF98 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#98FF98] font-semibold text-sm uppercase tracking-widest">
            Notre parcours
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Migration & Optimisation
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            De l&apos;infrastructure legacy vers une plateforme moderne React + Supabase,
            avec préservation du référencement et intégrations logistiques avancées.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {migrationSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 hover:border-[#98FF98]/40 transition-all duration-500 h-full">
                <motion.span
                  className="text-5xl font-black text-[#98FF98]/30 group-hover:text-[#98FF98]/60 transition-colors"
                >
                  {step.step}
                </motion.span>
                <h3 className="text-xl font-bold text-white mt-4 mb-3">{step.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
              </div>
              {i < migrationSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[#98FF98]/40" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {["React", "Supabase", "Stripe", "PayPal"].map((tech, i) => (
            <motion.div
              key={tech}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-center py-4 px-6 bg-white/5 rounded-xl border border-white/10 hover:border-[#98FF98]/30 transition-colors"
            >
              <span className="text-white font-semibold">{tech}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
