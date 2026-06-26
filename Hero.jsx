
import { FaArrowRight, FaDownload } from "react-icons/fa";

// Loading Screen
export function Loader() {
  return (
    <div className="fixed inset-0 bg-[#1E1B4B] flex items-center justify-center z-[9999]">
      <h1 className="text-white text-4xl md:text-6xl font-bold">
        Sayyid Madani School
      </h1>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80"
          alt="School"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        <span className="inline-block bg-[#D4AF37] text-black px-5 py-2 rounded-full font-semibold mb-6">
          Admissions Open 2026-27
        </span>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Sayyid Madani
          <br />
          English Medium School
        </h1>

        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10 text-gray-200">
          Nurturing Young Minds with Academic Excellence, Character Building,
          and Modern Education for a Brighter Future.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 transition">
            Apply Now <FaArrowRight />
          </button>

          <button className="border-2 border-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white hover:text-black transition">
            Download Prospectus <FaDownload />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <h3 className="text-3xl font-bold">1500+</h3>
            <p>Students</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <h3 className="text-3xl font-bold">20+</h3>
            <p>Faculty</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <h3 className="text-3xl font-bold">25+</h3>
            <p>Years</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <h3 className="text-3xl font-bold">100%</h3>
            <p>Results</p>
          </div>
        </div>
      </div>
    </section>
  );
}
