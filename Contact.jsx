function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#1E1B4B]">
            Contact Us
          </h2>

          <p className="text-gray-600 mt-4">
            We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Form */}
          <form className="bg-white p-8 rounded-3xl shadow-xl">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-4 rounded-xl mb-4"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-4 rounded-xl mb-4"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border p-4 rounded-xl mb-4"
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full border p-4 rounded-xl mb-4"
            ></textarea>

            <button className="w-full bg-[#1E1B4B] text-white py-4 rounded-xl">
              Send Message
            </button>
          </form>

          {/* Info */}
          <div>
            <h3 className="text-3xl font-bold text-[#1E1B4B] mb-6">
              School Information
            </h3>

            <p className="mb-4">
              📍 Alekala, Ullal
            </p>

            <p className="mb-4">
              📞 +91 XXXXX XXXXX
            </p>

            <p className="mb-4">
              ✉️ info@madanischool.com
            </p>
          </div>

        </div>

        {/* Google Map */}
       <div className="mt-16 rounded-3xl overflow-hidden shadow-xl">
  <iframe
    title="School Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4761.923999511771!2d74.85149371463872!3d12.824486699416362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35bf4f1144d4f%3A0xb0259e834edd86f3!2sAlekala%20Juma%20masjid!5e0!3m2!1sen!2sin!4v1782367393492!5m2!1sen!2sin"
    width="100%"
    height="450"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  ></iframe>
</div>

      </div>
    </section>
  );
}

export default Contact;