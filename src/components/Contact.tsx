import { Phone, Mail, MapPin } from 'lucide-react';

function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-80 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
            <div className="flex items-center justify-center gap-2 text-lg">
              <span className="text-gray-300">Home</span>
              <span className="text-cyan-400">•</span>
              <span className="text-cyan-400">Contact Us</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">CONTACT US</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-16">
            If You Have Any Query, Feel Free To Contact Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-cyan-500 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Call to ask any queastion</h3>
              <a href="tel:+911122334455" className="text-cyan-500 font-semibold text-lg hover:text-cyan-600">
                +91 1122334455
              </a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-cyan-500 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Email to get free quote</h3>
              <a href="mailto:mail@domain.com" className="text-cyan-500 font-semibold text-lg hover:text-cyan-600">
                mail@domain.com
              </a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-cyan-500 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Visit Our Office</h3>
              <p className="text-cyan-500 font-semibold text-lg">
                No 11 Athula Mawatha, Dehiwala-Mount Lavinia 10350
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-lg">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-6 py-4 rounded-lg bg-white border border-gray-200 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200 transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-6 py-4 rounded-lg bg-white border border-gray-200 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200 transition-all"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-6 py-4 rounded-lg bg-white border border-gray-200 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200 transition-all"
                />
                <textarea
                  placeholder="Message"
                  rows={6}
                  className="w-full px-6 py-4 rounded-lg bg-white border border-gray-200 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200 transition-all resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="rounded-lg overflow-hidden shadow-lg h-full min-h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0!2d79.8653!3d6.8500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTEnMDAuMCJOIDc5wrA1MSI1NC4wIkU!5e0!3m2!1sen!2slk!4v1234567890!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '500px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
