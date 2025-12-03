import { Phone, CheckCircle } from 'lucide-react';

function About() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-80 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">About Us</h1>
            <div className="flex items-center justify-center gap-2 text-lg">
              <span className="text-gray-300">Home</span>
              <span className="text-cyan-400">•</span>
              <span className="text-cyan-400">About Us</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-cyan-500 font-semibold mb-3">About Us</p>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                The Best IT Solution With 10 Years of Experience
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Selecting the best IT solution with 10 years of experience involves various factors, such as the specific needs of your organization, budget constraints, and the nature of the IT challenges you want to address.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-cyan-500 w-6 h-6 flex-shrink-0" />
                  <span className="text-slate-800 font-medium">Professional Staff</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-cyan-500 w-6 h-6 flex-shrink-0" />
                  <span className="text-slate-800 font-medium">24/7 Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-cyan-500 w-6 h-6 flex-shrink-0" />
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
                className="rounded-lg shadow-2xl w-full h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-cyan-500 font-semibold mb-3">TEAM MEMBERS</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-16">
            Professional Stuffs Ready to Help Your Business
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Alex Taylor"
                  className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cyan-500 mb-1">Alex Taylor</h3>
                <p className="text-gray-600">CEO</p>
              </div>
            </div>
            <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Lisa Patel"
                  className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cyan-500 mb-1">Lisa Patel</h3>
                <p className="text-gray-600">CTO</p>
              </div>
            </div>
            <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Rachel Taylor"
                  className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cyan-500 mb-1">Rachel Taylor</h3>
                <p className="text-gray-600">PM</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Alex Taylor"
                  className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cyan-500 mb-1">Alex Taylor</h3>
                <p className="text-gray-600">Frontend Developer</p>
              </div>
            </div>
            <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Lisa Patel"
                  className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cyan-500 mb-1">Lisa Patel</h3>
                <p className="text-gray-600">Backend Developer</p>
              </div>
            </div>
            <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Rachel Taylor"
                  className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cyan-500 mb-1">Rachel Taylor</h3>
                <p className="text-gray-600">UI/UX Designer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
