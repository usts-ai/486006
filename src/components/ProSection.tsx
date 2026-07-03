import { motion } from "framer-motion";

const features = [
  "Catalogue B2B dédié",
  "Tarifs professionnels",
  "Formation continue",
  "Support prioritaire",
];

export default function ProSection() {
  return (
    <section id="espace-pro" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1579684385127-1ef15b508118?w=1920&q=80"
          alt="Professionnels de santé"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a2a]/95 via-[#2E7D32]/85 to-[#1a3a2a]/70" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#98FF98] font-semibold text-sm uppercase tracking-widest">
              Espace Professionnel
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-6">
              Un espace dédié aux professionnels de santé
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Accédez à notre catalogue B2B, bénéficiez de tarifs préférentiels
              et rejoignez une communauté de praticiens engagés pour la santé préventive.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-[#98FF98]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#98FF98]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/90 text-sm font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#espace-pro"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(152,255,152,0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#98FF98] text-[#1a3a2a] font-bold rounded-full shadow-xl"
            >
              Accéder à l&apos;espace pro
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <span className="text-white/60 text-sm">Tableau de bord pro</span>
                <span className="px-3 py-1 bg-[#98FF98]/20 text-[#98FF98] text-xs font-bold rounded-full">
                  En ligne
                </span>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Commandes ce mois", value: "127", change: "+18%" },
                  { label: "Produits actifs", value: "342", change: "+5%" },
                  { label: "Clients référés", value: "89", change: "+24%" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <p className="text-white/50 text-xs">{item.label}</p>
                      <p className="text-2xl font-bold text-white">{item.value}</p>
                    </div>
                    <span className="text-[#98FF98] text-sm font-bold">{item.change}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 h-32 flex items-end gap-2">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                    className="flex-1 bg-gradient-to-t from-[#4CAF50] to-[#98FF98] rounded-t-lg"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
