import { motion } from "framer-motion";

const integrations = [
  {
    name: "Stripe",
    description: "Paiements sécurisés par carte bancaire",
    color: "#635BFF",
  },
  {
    name: "PayPal",
    description: "Paiement express et confiance client",
    color: "#003087",
  },
  {
    name: "Packlink PRO",
    description: "Expédition optimisée multi-transporteurs",
    color: "#4CAF50",
  },
  {
    name: "Delivengo Easy",
    description: "Livraison internationale simplifiée",
    color: "#ADD8E6",
  },
];

export default function IntegrationsSection() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-[#98FF98]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-[#666666] uppercase tracking-widest mb-10"
        >
          Intégrations partenaires
        </motion.p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {integrations.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F5F5F5] border border-transparent hover:border-[#98FF98]/40 transition-all duration-300"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-white font-bold text-lg shadow-lg"
                style={{ backgroundColor: item.color }}
              >
                {item.name.charAt(0)}
              </div>
              <h3 className="font-bold text-[#333333] text-sm md:text-base mb-1">{item.name}</h3>
              <p className="text-xs text-[#666666]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
