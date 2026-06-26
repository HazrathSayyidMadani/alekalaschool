import { FaDownload, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";



function Admissions() {
  return (
    <section
      id="admissions"
      className="py-24 bg-gradient-to-r from-[#1E1B4B] to-[#556B2F] text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>
            <span className="bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold">
              Admissions Open 2026-27
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-6">
              Join Our Learning Community
            </h2>

            <p className="text-gray-200 text-lg mb-8">
              Admissions are now open for the academic year 2026-27.
              Give your child the opportunity to learn, grow,
              and succeed in a nurturing environment.
            </p>

            <div className="space-y-4 mb-8">
              <p>✅ Experienced Faculty</p>
              <p>✅ Smart Classrooms</p>
              <p>✅ Safe Campus</p>
              <p>✅ Academic Excellence</p>
              <p>✅ Sports & Activities</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold flex items-center gap-2">
                Apply Now <FaArrowRight />
              </button>

              <button className="border-2 border-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-white hover:text-black transition">
                <FaDownload />
                Download Prospectus
              </button>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-3xl font-bold text-[#1E1B4B] mb-6">
              Admission Enquiry
            </h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Student Name"
                className="w-full border p-4 rounded-xl"
              />

              <input
                type="text"
                placeholder="Parent Name"
                className="w-full border p-4 rounded-xl"
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="w-full border p-4 rounded-xl"
              />

              <select className="w-full border p-4 rounded-xl">
                <option>Select Class</option>
                <option>LKG</option>
                <option>UKG</option>
                <option>Class 1</option>
                <option>Class 2</option>
                <option>Class 3</option>
                <option>Class 4</option>
                <option>Class 5</option>
                <option>Class 6</option>
                <option>Class 7</option>
                <option>Class 8</option>
                <option>Class 9</option>
                <option>Class 10</option>
              </select>

              <button
                type="submit"
                className="w-full bg-[#1E1B4B] text-white py-4 rounded-xl font-semibold"
              >
                Submit Enquiry
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Admissions;