
import React, { useState, useEffect } from 'react';
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation 
} from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Menu, 
  X, 
  ArrowRight,
  MapPin,
  Clock,
  ExternalLink
} from 'lucide-react';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Clients from './pages/Clients';
import Tools from './pages/Tools';
import Statutory from './pages/Statutory';
import Contact from './pages/Contact';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Turnkey Projects', path: '/projects' },
    { name: 'Clients', path: '/clients' },
    { name: 'Tools & Infra', path: '/tools' },
    { name: 'Statutory', path: '/statutory' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
          <div className="w-12 h-12 bg-corporateBlue rounded flex items-center justify-center text-white font-bold text-xl">RK</div>
          <div className="flex flex-col">
            <span className="text-professionalGreen font-bold text-lg leading-tight uppercase">M/S Radha Krishna</span>
            <span className="text-corporateBlue font-semibold text-xs uppercase">Enterprise</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-professionalGreen ${
                location.pathname === link.path ? 'text-professionalGreen border-b-2 border-professionalGreen' : 'text-corporateBlue'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-professionalGreen text-white px-5 py-2 rounded-md text-sm font-bold hover:bg-opacity-90 transition-all flex items-center"
          >
            Request a Quote <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-corporateBlue" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t shadow-xl p-6 flex flex-col space-y-4 animate-in slide-in-from-top">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={`text-lg font-bold ${
                location.pathname === link.path ? 'text-professionalGreen' : 'text-corporateBlue'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={closeMenu}
            className="bg-professionalGreen text-white w-full py-3 rounded-md text-center font-bold"
          >
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-corporateBlue text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white text-corporateBlue rounded flex items-center justify-center font-bold">RK</div>
            <h3 className="text-xl font-bold">M/S Radha Krishna Enterprise</h3>
          </div>
          <p className="text-blue-100 text-sm leading-relaxed">
            Reputed Electrical & Instrumentation turnkey contractor since 2009. 
            Authorized TDK (EPCOS) Service Centre for Power Factor improvement solutions.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-8 h-8 bg-white/10 flex items-center justify-center rounded-full hover:bg-professionalGreen transition-colors">
              <Phone className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 bg-white/10 flex items-center justify-center rounded-full hover:bg-professionalGreen transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 border-l-4 border-professionalGreen pl-3 uppercase">Quick Links</h4>
          <ul className="grid grid-cols-2 gap-y-3">
            <li><Link to="/" className="text-sm text-blue-100 hover:text-professionalGreen">Home</Link></li>
            <li><Link to="/about" className="text-sm text-blue-100 hover:text-professionalGreen">About Us</Link></li>
            <li><Link to="/services" className="text-sm text-blue-100 hover:text-professionalGreen">Services</Link></li>
            <li><Link to="/projects" className="text-sm text-blue-100 hover:text-professionalGreen">Projects</Link></li>
            <li><Link to="/clients" className="text-sm text-blue-100 hover:text-professionalGreen">Clients</Link></li>
            <li><Link to="/contact" className="text-sm text-blue-100 hover:text-professionalGreen">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 border-l-4 border-professionalGreen pl-3 uppercase">Contact Details</h4>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-professionalGreen shrink-0 mt-1" />
              <span className="text-sm text-blue-100">West Bengal, India (Regd. Office Kolkata/Howrah)</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-professionalGreen shrink-0" />
              <span className="text-sm text-blue-100">+91 62907 13394 / 97487 65805</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-professionalGreen shrink-0" />
              <span className="text-sm text-blue-100">radhakrishnaenterprise@gmail.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-professionalGreen shrink-0" />
              <span className="text-sm text-blue-100">Mon - Sat: 10:00 AM - 07:00 PM</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center">
        <p className="text-sm text-blue-200">
          © {new Date().getFullYear()} M/s Radha Krishna Enterprise. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/statutory" element={<Statutory />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />

        {/* Fixed Mobile Actions */}
        <div className="fixed bottom-6 w-full px-6 flex justify-between lg:hidden z-40">
          <a 
            href="https://wa.me/916290713394" 
            target="_blank" 
            className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
          >
            <MessageSquare className="w-8 h-8" />
          </a>
          <a 
            href="mailto:radhakrishnaenterprise@gmail.com" 
            className="w-14 h-14 bg-corporateBlue text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
          >
            <Mail className="w-8 h-8" />
          </a>
        </div>
      </div>
    </Router>
  );
};

export default App;
