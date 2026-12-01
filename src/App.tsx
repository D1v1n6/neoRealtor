import About from "./components/About";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Investment from "./components/Investment";
import Navbar from "./components/Navbar";
import Properties from "./components/Properties";
import WhyNeo from "./components/WhyNeo";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero/>
      <About/>
      <Properties/>
      <Investment/>
      <WhyNeo/>
      <Footer/>
    </div>
  );
}

export default App;