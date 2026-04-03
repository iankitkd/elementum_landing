import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
