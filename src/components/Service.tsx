import { Smartphone, Globe,Cloud, TestTube } from 'lucide-react';

function Service() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-80 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Services</h1>
            <div className="flex items-center justify-center gap-2 text-lg">
              <span className="text-gray-300">Home</span>
              <span className="text-cyan-400">•</span>
              <span className="text-cyan-400">Services</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">OUR SERVICES</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-16">
            Custom IT Solutions for Your Successful Business
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-10 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-cyan-500 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <Smartphone className="w-10 h-10 text-white -rotate-45" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">UI/UX Design</h3>
              <p className="text-gray-600 leading-relaxed">
                Creating intuitive and engaging user experiences that delight users and drive conversions.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-10 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-cyan-500 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <Smartphone className="w-10 h-10 text-white -rotate-45" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">App Development</h3>
              <p className="text-gray-600 leading-relaxed">
                App development refers to the process of creating software applications, often designed to run on mobile devices like smartphones and tablets.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-10 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-cyan-500 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <Globe className="w-10 h-10 text-white -rotate-45" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Web Development</h3>
              <p className="text-gray-600 leading-relaxed">
                Web development is the process of creating and maintaining websites or web applications for the internet.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-10 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-cyan-500 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <TestTube className="w-10 h-10 text-white -rotate-45" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">QA & Testing</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive testing to ensure your software is reliable, secure, and bug-free.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-10 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-cyan-500 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <Cloud className="w-10 h-10 text-white -rotate-45" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Cloud Integration</h3>
              <p className="text-gray-600 leading-relaxed">
                Seamless cloud solutions that enhance your infrastructure and improve operational efficiency.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-10 rounded-lg shadow-xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Call Us For Quote</h3>
                <p className="mb-6 text-white/90">
                  I'm just a text-based AI and I'm unable to make phone calls. However, if you're looking to request a quote, you should feel free to provide the relevant materials they've provided.
                </p>
                <div className="text-3xl font-bold mb-2">+91 1234567890</div>
                <button className="bg-white text-cyan-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors mt-4">
                  Contact Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">TESTIMONIAL</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            What Our Clients Say About Our Digital Services
          </h2>
          <div className="w-24 h-1 bg-cyan-500 mx-auto mb-16"></div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Michael Anderson"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <h4 className="font-bold text-slate-900">Michael Anderson</h4>
                  <p className="text-sm text-gray-600">PROFESSION</p>
                </div>
              </div>
              <p className="text-gray-600 text-left leading-relaxed">
                The Information Technology (IT) field encompasses a wide range of professions and career opportunities. IT professionals work with technology systems and software to design, develop, manage, and maintain various aspects of computing and information systems.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Emily Davis"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <h4 className="font-bold text-slate-900">Emily Davis</h4>
                  <p className="text-sm text-gray-600">BUSINESS WOMEN</p>
                </div>
              </div>
              <p className="text-gray-600 text-left leading-relaxed">
                Business women refers to women who are actively engaged in various aspects of the business world. This can include women who are entrepreneurs, business owners, corporate executives, managers, professionals, or employees in various industries.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="James Wilson"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <h4 className="font-bold text-slate-900">James Wilson</h4>
                  <p className="text-sm text-gray-600">APPLICATION DEVELOPMENT</p>
                </div>
              </div>
              <p className="text-gray-600 text-left leading-relaxed">
                Application development refers to the process of creating software applications for various platforms and devices, such as mobile phones, desktop computers, web browsers, and more.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Service;
