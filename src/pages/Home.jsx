import { Link } from 'react-router-dom';
import { 
  CheckCircleIcon, 
  ArrowRightIcon, 
  StarIcon, 
  PhoneIcon, 
  MailIcon 
} from '../components/Icons';
import Semecha3 from '../assets/semudah/semecha3.png';
import { homeDataWithIcons } from '../data';
import React from 'react';
const Home = () => {
  const { services, products, serviceItems, testimonials } = homeDataWithIcons;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 hero-pattern">
        <div className="laptop-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold mb-4">
                🎉 Welcome to SEMUDAH
              </div>
              <h1 className="laptop-hero-title font-bold mb-4 leading-tight">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Semua Menjadi
                </span>
                <br />
                <span className="text-gray-900">Mudah</span>
              </h1>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Production unit by SMKN 12 Jakarta delivering professional quality printing, merchandise, and IT services with affordable prices.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/catalog"
                  className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Lihat Katalog</span>
                  <ArrowRightIcon />
                </Link>
                <Link
                  to="/about"
                  className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 text-center"
                >
                  Tentang Kami
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-200">
                <div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">500+</div>
                  <div className="text-xs text-gray-600">Pelanggan Puas</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">10+</div>
                  <div className="text-xs text-gray-600">Jenis Layanan</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">100%</div>
                  <div className="text-xs text-gray-600">Garansi Kualitas</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden">
                <img 
                  src={Semecha3} 
                  alt="SEMUDAH Hero" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0"></div>
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                    <CheckCircleIcon />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">Kualitas Terjamin</div>
                    <div className="text-xs text-gray-600">Harga Terjangkau</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding bg-white">
        <div className="laptop-container">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">Mengapa Memilih Kami</span>
            <h2 className="laptop-section-title font-bold mt-2 mb-3">Keunggulan SEMUDAH</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen memberikan layanan terbaik dengan kualitas premium dan harga yang kompetitif
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((item, idx) => (
              <div 
                key={idx}
                className="service-card pt-4 pb-4 px-4 sm:px-3 lg:px-0 bg-white rounded-xl laptop-card-padding shadow-lg hover:shadow-xl border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 text-white">
                  <item.icon />
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 laptop-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="laptop-container">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">Produk & Layanan</span>
            <h2 className="laptop-section-title font-bold mt-2 mb-3">Apa yang Kami Tawarkan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai produk merchandise custom dan layanan profesional untuk kebutuhan Anda
            </p>
          </div>

          <div className="pt-4 pb-16 px-4 sm:px-6 lg:px-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {products.map((item, idx) => (
              <div 
                key={idx}
                className="group pt-4 pb-4 px-4 sm:px-3 lg:px-0 bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="portfolio-item relative h-48 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="portfolio-overlay">
                    <Link 
                      to="/catalog"
                      className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-all text-sm"
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </div>
                <div className="laptop-card-padding">
                  <div className="text-xs text-blue-600 font-semibold mb-1">{item.cat}</div>
                  <h3 className="font-bold text-base mb-1 text-gray-900">{item.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-bold text-sm">Rp {item.price}</span>
                    <Link 
                      to="/catalog"
                      className="text-blue-600 hover:text-blue-700 font-medium text-xs flex items-center space-x-1"
                    >
                      <span>Detail</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Services Cards */}
          <div className="grid pt-4 pb-16 px-4 sm:px-6 lg:px-0 grid-cols-1 md:grid-cols-3 gap-4">
            {serviceItems.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white pt-4 pb-4 px-4 sm:px-3 lg:px-0 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="portfolio-item relative h-40 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="portfolio-overlay">
                    <Link 
                      to="/catalog"
                      className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-all text-sm"
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </div>
                <div className="laptop-card-padding">
                  <h3 className="font-bold text-base mb-1 text-gray-900">{item.name}</h3>
                  <p className="text-gray-600 text-xs mb-3">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-bold text-sm">{item.price}</span>
                    <Link 
                      to="/catalog"
                      className="text-blue-600 hover:text-blue-700 font-medium text-xs flex items-center space-x-1"
                    >
                      <span>Detail</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/catalog"
              className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 inline-flex items-center space-x-2"
            >
              <span>Lihat Semua Produk</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 laptop-paddin pt-2 pb-16 px-4 sm:px-6 lg:px-0 bg-white ">
        <div className="laptop-container">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">Testimoni</span>
            <h2 className="laptop-section-title font-bold mt-2 mb-3">Apa Kata Mereka</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kepuasan pelanggan adalah prioritas utama kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div 
                key={idx}
                className="pt-4 pb-4 px-4 sm:px-3 lg:px-0 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl laptop-card-padding shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed italic text-sm">"{item.text}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{item.name}</div>
                    <div className="text-xs text-gray-600">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 laptop-padding pt-24 pb-16 px-4 sm:px-6 lg:px-0">
        <div className="laptop-container">
          <div className="gradient-primary rounded-2xl p-8 text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 hero-pattern opacity-10"></div>
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-3">Siap Berkolaborasi dengan Kami?</h2>
              <p className="text-cyan-50 mb-6 max-w-2xl mx-auto">
                Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik untuk kebutuhan Anda
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all inline-flex items-center justify-center space-x-2"
                >
                  <PhoneIcon />
                  <span>Chat WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition-all inline-flex items-center justify-center space-x-2"
                >
                  <MailIcon />
                  <span>Hubungi Kami</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;