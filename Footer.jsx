function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-2xl font-bold mb-4">
              Sayyid Madani English Medium School
            </h3>

            <p className="text-gray-400">
              Inspiring excellence through education,
              discipline, and values.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Quick Links
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>About</li>
              <li>Admissions</li>
              <li>Gallery</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Contact
            </h4>

            <p className="text-gray-400">
              Alekala, Ullal
            </p>

            <p className="text-gray-400">
              +91 XXXXX XXXXX
            </p>

            <p className="text-gray-400">
              info@madanischool.com
            </p>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
          © 2026 Sayyid Madani English Medium School. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;