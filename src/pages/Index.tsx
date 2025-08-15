
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import ConsoleSimulator from "@/components/ConsoleSimulator";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gaming-dark text-white">
      <Hero />
      <ProductShowcase />
      <ConsoleSimulator />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
