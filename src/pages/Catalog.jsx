import { PhoneIcon } from '../components/Icons';
import { homeDataWithIcons } from '../data';
import React from 'react';
const Catalog = () => {
  const { products, serviceItems } = homeDataWithIcons;

  return (
    <div>
      {/* Catalog Hero */}
      <section className="pt-24 pb-12 laptop-padding bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="laptop-container text-center">
          <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">Katalog Kami</span>
          <h1 className="text-4xl font-bold mt-2 mb-4">
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Produk & Jasa
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Temukan berbagai produk merchandise custom dan layanan profesional yang sesuai dengan kebutuhan Anda
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 pt-24 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding bg-white">
        <div className="laptop-container">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2 text-gray-900">Produk Merchandise</h2>
            <p className="text-gray-600 text-sm">Produk custom berkualitas tinggi untuk berbagai kebutuhan</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white pt-4 pb-4 px-4 sm:px-3 lg:px-0 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="portfolio-item relative h-56 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="portfolio-overlay">
                    <a
                      href="https://wa.me/6285176859718?text=Halo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-blue-600 px-4 py-2 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center space-x-2 text-sm"
                    >
                      <PhoneIcon />
                      <span>Pesan Sekarang</span>
                    </a>
                  </div>
                </div>
                <div className="laptop-card-padding">
                  <h3 className="font-bold text-lg mb-1 text-gray-900 group-hover:text-blue-600 transition-colors">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 leading-relaxed">{item.desc}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Mulai dari</div>
                      <div className="text-xl font-bold text-blue-600">Rp {item.price}</div>
                    </div>
                    <a
                      href="https://wa.me/6285176859718?text=Halo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gradient-primary text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all text-sm"
                    >
                      Order
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="laptop-container">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2 text-gray-900">Layanan Jasa</h2>
            <p className="text-gray-600 text-sm">Layanan profesional untuk kebutuhan printing dan IT Anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceItems.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white pt-4 pb-4 px-4 sm:px-3 lg:px-0 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="portfolio-item relative h-48 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="portfolio-overlay">
                    <a
                      href="https://wa.me/6285176859718?text=Halo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-blue-600 px-4 py-2 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center space-x-2 text-sm"
                    >
                      <PhoneIcon />
                      <span>Hubungi Kami</span>
                    </a>
                  </div>
                </div>
                <div className="laptop-card-padding">
                  <h3 className="font-bold text-lg mb-1 text-gray-900">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 leading-relaxed">{item.desc}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="text-lg font-bold text-blue-600">{item.price}</div>
                    <a
                      href="https://wa.me/6285176859718?text=Halo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gradient-primary text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all text-sm inline-flex items-center space-x-2"
                    >
                      <PhoneIcon />
                      <span>Hubungi</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pt-4 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding bg-white">
        <div className="laptop-container text-center">
          <div className="gradient-primary rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-3">Butuh Bantuan Memilih?</h2>
            <p className="text-cyan-50 mb-6">
              Tim kami siap membantu Anda menemukan produk atau layanan yang tepat
            </p>
            <a
              href="https://wa.me/6285176859718?text=Halo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all"
            >
              <PhoneIcon />
              <span>Konsultasi Gratis</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catalog;