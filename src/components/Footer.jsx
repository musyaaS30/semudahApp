import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from './Icons';

const Footer = () => {
  const footerLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/catalog', label: 'Catalog' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 pt-2 pb-6 px-4 sm:px-6 lg:px-0">
      <div className="laptop-container laptop-padding py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="./assets/semudah/SEMUDAH-LOGO-3.png" alt="" className='w-40'/>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed text-sm">
              Unit Produksi RPL SMKN 12 Jakarta menyediakan layanan profesional dalam bidang digital printing, fotokopi, merchandise custom, dan IT services dengan kualitas terbaik.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 flex items-center justify-center transition-all">
                <span className="text-2xl">
                <i className="fa-brands fa-instagram"></i>
                </span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="capitalize hover:text-cyan-400 transition-colors flex items-center space-x-2 text-sm"
                  >
                    <span className="text-cyan-400">›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Kontak Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPinIcon />
                <span className="text-xs">SMKN 12 Jakarta</span>
              </li>
              <li className="flex items-center space-x-2">
                <PhoneIcon />
                <span className="text-xs">+62 851-7685-9718</span>
              </li>
              <li className="flex items-center space-x-2">
                <MailIcon />
                <span className="text-xs">officialsemudah@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <ClockIcon />
                <span className="text-xs">Senin - Jumat, 07:00 - 15:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <p className="text-xs text-gray-400">
              &copy; 2025 <span className="text-cyan-400">SEMUDAH</span> - Unit Produksi RPL SMKN 12 Jakarta. All rights reserved.
            </p>
            <div className="flex space-x-4 text-xs">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;