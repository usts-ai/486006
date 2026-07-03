import { motion } from "framer-motion";
import { blogArticles } from "../data/mockData";

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 md:py-28 bg-[#E6E6FA]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4CAF50] font-semibold text-sm uppercase tracking-widest">
            Blog scientifique
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#333333] mt-3 mb-4">
            La science au service de votre santé
          </h2>
          <p className="text-[#666666] max-w-2xl mx-auto">
            Articles validés par nos experts, optimisés pour le référencement et accessibles à tous.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogArticles.map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <motion.img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-[#4CAF50] text-xs font-bold rounded-full">
                  {article.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-[#999999] mb-3">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 rounded-full bg-[#999999]" />
                  <span>{article.readTime} de lecture</span>
                </div>
                <h3 className="text-lg font-bold text-[#333333] mb-3 group-hover:text-[#4CAF50] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed line-clamp-3 mb-4">
                  {article.excerpt}
                </p>
                <motion.a
                  href="#blog"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-[#4CAF50] font-semibold text-sm"
                >
                  Lire l&apos;article
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
