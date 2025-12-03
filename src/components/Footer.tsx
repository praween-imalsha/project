import { Facebook, Twitter, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">AR</span>
              </div>
              <div>
                <div className="text-lg font-bold text-white">ARTecX</div>
                <div className="text-xs text-cyan-400 font-semibold">Solutions</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Empowering businesses with next-gen software solutions that are fast, scalable, and beautiful.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Facebook className="w-5 h-5 text-gray-300" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Twitter className="w-5 h-5 text-gray-300" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Linkedin className="w-5 h-5 text-gray-300" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Github className="w-5 h-5 text-gray-300" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="/blog" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Mobile App Development
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Cloud Integration
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  QA & Testing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">
                    123 Innovation Drive, Tech Valley, CA 94043
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a href="tel:+15551234567" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a href="mailto:info@artecx.com" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  info@artecx.com
                </a>
              </div>
            </div>

            <div className="mt-6">
              <input
                type="email"
                placeholder="Subscribe to our newsletter"
                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200/20 transition-all"
              />
              <button className="w-full mt-3 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-12">
          <div className="grid md:grid-cols-3 gap-6 mb-8 text-sm">
            <div>
              <h4 className="text-white font-semibold mb-3">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">API Reference</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {currentYear} ARTecX Solutions. All rights reserved.</p>
            <p className="mt-2 text-xs text-gray-500">
              Designed with passion for digital transformation
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
