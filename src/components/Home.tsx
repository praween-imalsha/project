import { Phone, CheckCircle, Users, Target, Headphones, DollarSign } from 'lucide-react';
import { useEffect, useState } from 'react';

function Home() {
  const images = [
    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920',
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % images.length);
    }, 5000); // change slide every 5s
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[600px] bg-gradient-to-r from-slate-900 to-slate-800">
        {images.map((src, i) => (
          <div
            key={src}
            aria-hidden="true"
            style={{ backgroundImage: `url(${src})` }}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${i === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Empowering Businesses with Next-Gen Software Solutions
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Transform your business with innovative IT solutions that drive growth and efficiency
            </p>
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
            {/* ... existing code ... */}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                The Best IT Solution With 10 Years of Experience
              </h2>
              <p className="text-gray-600 mb-8">
                Selecting the best IT solution with 10 years of experience involves various factors, such as the specific needs of your organization, budget constraints, and the nature of the IT challenges you want to address.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-cyan-500 w-6 h-6" />
                  <span className="text-slate-800 font-medium">Award Winning</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-cyan-500 w-6 h-6" />
                  <span className="text-slate-800 font-medium">24/7 Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-cyan-500 w-6 h-6" />
                  <span className="text-slate-800 font-medium">Professional Staff</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-cyan-500 w-6 h-6" />
                  <span className="text-slate-800 font-medium">Fair Prices</span>
                </div>
              </div>
              <div className="bg-cyan-500 text-white p-6 rounded-lg inline-flex items-center gap-4">
                <Phone className="w-8 h-8" />
                <div>
                  <p className="text-sm">Call to ask any question</p>
                  <p className="text-xl font-bold">+91 1234567890</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team collaboration"
                className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">OUR SERVICES</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-16">
            We Are Here to Grow Your Business Exponentially
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-cyan-500 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Experienced Developers</h3>
              <p className="text-gray-600">Our team of skilled developers brings years of expertise to every project.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-cyan-500 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Scalable Solutions</h3>
              <p className="text-gray-600">Build solutions that grow with your business needs and scale effortlessly.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-cyan-500 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Trusted by Clients</h3>
              <p className="text-gray-600">Join hundreds of satisfied clients who trust us with their digital transformation.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-cyan-500 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">24/7 Support</h3>
              <p className="text-gray-600">Our support team is always ready to assist you whenever you need help.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">OUR WORK</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Custom IT Solutions for Your Successful Business
          </h2>
          <p className="text-gray-600 mb-16 max-w-2xl mx-auto">
            Explore our portfolio of successful projects and see how we've helped businesses transform digitally.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img
                src="https://images.pexels.com/photos/270360/pexels-photo-270360.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Project 1"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white">
                  <span className="bg-cyan-500 px-3 py-1 rounded text-sm font-semibold">Web Design</span>
                  <h3 className="text-xl font-bold mt-3">E-Commerce Platform</h3>
                </div>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Project 2"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white">
                  <span className="bg-cyan-500 px-3 py-1 rounded text-sm font-semibold">Development</span>
                  <h3 className="text-xl font-bold mt-3">Mobile Application</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">TESTIMONIAL</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-16">
            What Our Clients Say About Our Digital Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold">
                  MA
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-slate-900">Michael Anderson</h4>
                  <p className="text-sm text-gray-600">PROFESSION</p>
                </div>
              </div>
              <p className="text-gray-600 text-left">
                The Information Technology (IT) field encompasses a wide range of professions and career opportunities. IT professionals work with technology systems and software to design, develop, manage, and maintain various aspects of computing and information systems.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold">
                  ED
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-slate-900">Emily Davis</h4>
                  <p className="text-sm text-gray-600">BUSINESS WOMEN</p>
                </div>
              </div>
              <p className="text-gray-600 text-left">
                Business women refers to women who are actively engaged in various aspects of the business world. This can include women who are entrepreneurs, business owners, corporate executives, managers, professionals, or employees in various industries.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold">
                  JW
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-slate-900">James Wilson</h4>
                  <p className="text-sm text-gray-600">APPLICATION DEVELOPMENT</p>
                </div>
              </div>
              <p className="text-gray-600 text-left">
                Application development refers to the process of creating software applications for various platforms and devices, such as mobile phones, desktop computers, web browsers, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">TEAM MEMBERS</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-16">
            Professional Stuffs Ready to Help Your Business
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Alex Taylor"
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-bold text-cyan-500 mb-1">Alex Taylor</h3>
              <p className="text-gray-600">Engineer</p>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Lisa Patel"
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-bold text-cyan-500 mb-1">Lisa Patel</h3>
              <p className="text-gray-600">Professor</p>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Rachel Taylor"
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-bold text-cyan-500 mb-1">Rachel Taylor</h3>
              <p className="text-gray-600">Scientist</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <p className="text-cyan-400 font-semibold mb-3">Our Mission</p>
              <p className="text-gray-300 leading-relaxed">
                To be a leading IT services provider, delivering innovative solutions that empower businesses to thrive in the digital age while maintaining the highest standards of quality and customer satisfaction.
              </p>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Mission"
                className="rounded-lg shadow-xl w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Vision"
                className="rounded-lg shadow-xl w-full h-64 object-cover"
              />
            </div>
            <div>
              <p className="text-cyan-500 font-semibold mb-3">Our Vision</p>
              <p className="text-gray-700 leading-relaxed">
                To be the trusted partner for digital transformation, recognized globally for our innovative solutions and commitment to excellence in delivering cutting-edge technology services.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
