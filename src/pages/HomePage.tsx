import Header from "../components/Header";
import Hero from "../components/Hero";
import StatsSection from "../components/StatsSection";
import ProductsSection from "../components/ProductsSection";
import MigrationSection from "../components/MigrationSection";
import IntegrationsSection from "../components/IntegrationsSection";
import BlogSection from "../components/BlogSection";
import ProSection from "../components/ProSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <ProductsSection />
        <MigrationSection />
        <IntegrationsSection />
        <BlogSection />
        <ProSection />
      </main>
      <Footer />
    </div>
  );
}
