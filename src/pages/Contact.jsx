import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
} from "../components/Icons";
import React from 'react';
const Contact = () => {
  const contactInfo = [
    {
      icon: MapPinIcon,
      title: "Alamat",
      content: "SMKN 12 Jakarta",
      subtext: "Kunjungi kami di lokasi",
    },
    {
      icon: PhoneIcon,
      title: "WhatsApp",
      content: "+62 851-7685-9718",
      subtext: "Senin - Jumat, 08:00 - 15:00",
    },
    { 
      icon: MailIcon,
      title: "Email",
      content: "officialsemudah@gmail.com",
      subtext: "Kirim pesan ke kami",
    },
    {
      icon: ClockIcon,
      title: "Jam Operasional",
      content: "07:00 - 15:00 WIB",
      subtext: "Senin - Jumat",
    },
  ];

  return (
    <div>
      {/* Contact Hero */}
      <section className="pt-24 pb-12 laptop-padding bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="laptop-container text-center">
          <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">
            Hubungi Kami
          </span>
          <h1 className="text-4xl font-bold mt-2 mb-4">
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Kami siap membantu kebutuhan Anda. Jangan ragu untuk menghubungi
            kami
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding bg-white">
        <div className="laptop-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {contactInfo.map((item, idx) => (
              <div
                key={idx}
                className="pt-4 pb-4 px-4 sm:px-3 lg:px-0 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl laptop-card-padding text-center hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform">
                  <item.icon />
                </div>
                <h3 className="font-bold text-base mb-1 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-900 font-semibold text-sm mb-1">
                  {item.content}
                </p>
                <p className="text-gray-600 text-xs">{item.subtext}</p>
              </div>
            ))}
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                Mari Terhubung
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Kami senang mendengar dari Anda! Apakah Anda memiliki pertanyaan
                tentang produk kami, butuh konsultasi, atau ingin diskusi
                proyek? Tim kami siap membantu.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 text-white">
                    <MapPinIcon />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1 text-gray-900">
                      Lokasi Kami
                    </h3>
                    <p className="text-gray-600 text-sm">SMKN 12 Jakarta</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Mudah dijangkau dengan transportasi umum
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 text-white">
                    <PhoneIcon />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1 text-gray-900">
                      Telepon/WhatsApp
                    </h3>
                    <p className="text-gray-600 text-sm">+62 851-7685-9718</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Senin - Jumat, 07:00 - 15:00 WIB
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 text-white">
                    <MailIcon />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1 text-gray-900">
                      Email
                    </h3>
                    <p className="text-gray-600 text-sm">officialsemudah@gmail.com</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Kami akan merespons dalam 24 jam
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="font-bold text-base mb-3 text-gray-900">
                  Ikuti Kami
                </h3>
                <div className="flex space-x-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 hover:from-cyan-500 hover:to-blue-600 flex items-center justify-center transition-all hover:text-white text-blue-600"
                  >
                    <span className="font-bold text-2xl"><i className="fa-brands fa-instagram"></i></span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - CTA */}
            <div>
              <div className="pt-4 pb-4 px-4 sm:px-3 lg:px-0 gradient-primary rounded-2xl laptop-card-padding shadow-xl text-white h-full flex flex-col justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                    <PhoneIcon />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">
                    Hubungi Kami Sekarang!
                  </h2>
                  <p className="text-cyan-50 mb-6 leading-relaxed">
                    Klik tombol di bawah untuk langsung chat dengan tim kami via
                    WhatsApp. Kami siap membantu Anda!
                  </p>

                  <a
                    href="https://wa.me/6285176859718"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:shadow-xl transition-all mb-4"
                  >
                    <PhoneIcon />
                    <span>Chat WhatsApp</span>
                  </a>

                  <div className="pt-6 border-t border-white/20">
                    <p className="text-xs text-cyan-50 mb-2">
                      Atau kirim email ke:
                    </p>
                    <a
                      href="mailto:officialsemudah@gmail.com"
                      className="text-white font-semibold hover:text-cyan-200 transition-colors text-sm"
                    >
                      officialsemudah@gmail.com
                    </a>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                      <div className="text-lg font-bold mb-1">Fast</div>
                      <div className="text-xs text-cyan-100">Response</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                      <div className="text-lg font-bold mb-1">24/7</div>
                      <div className="text-xs text-cyan-100">WhatsApp</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                      <div className="text-lg font-bold mb-1">Free</div>
                      <div className="text-xs text-cyan-100">Konsultasi</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-16 laptop-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="laptop-container">
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.1183200640176!2d106.88321187462654!3d-6.114769993871817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1fc0f11e3263%3A0x54a03664a7090923!2sVocational%20High%20School%20State%2012%20of%20Jakarta!5e0!3m2!1sen!2sid!4v1761612808505!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                text="Lokasi SMKN 12 JAKARTA"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
