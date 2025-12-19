import { 
  CheckCircleIcon, 
  SparklesIcon, 
  TrendingUpIcon 
} from '../components/Icons';
import React from 'react';
const About = () => {
  const values = [
    { title: 'Harga Kompetitif dan Terjangkau', desc: 'Kami menawarkan harga yang sangat kompetitif tanpa mengorbankan kualitas produk dan layanan' },
    { title: 'Kualitas Hasil Produksi Terjamin', desc: 'Setiap produk melalui quality control ketat untuk memastikan hasil terbaik untuk Anda' },
    { title: 'Proses Cepat dan Efisien', desc: 'Sistem kerja yang terorganisir memastikan pesanan Anda selesai tepat waktu' },
    { title: 'Tim Profesional dan Berpengalaman', desc: 'Didukung oleh siswa-siswi terbaik jurusan RPL dengan bimbingan guru profesional' },
    { title: 'Layanan Konsultasi Gratis', desc: 'Konsultasikan kebutuhan Anda dengan tim kami tanpa biaya tambahan' },
    { title: 'Lokasi Strategis', desc: 'Berlokasi di SMKN 12 Jakarta yang mudah dijangkau dengan berbagai transportasi' }
  ];

  return (
    <div>
      {/* About Hero */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="laptop-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">Tentang Kami</span>
              <h1 className="text-4xl font-bold mt-2 mb-4">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  SEMUDAH
                </span>
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                SEMUDAH adalah unit produksi jurusan Rekayasa Perangkat Lunak (RPL) di SMKN 12 Jakarta yang menyediakan berbagai layanan profesional dalam bidang digital printing, fotokopi, dan IT services.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Kami berkomitmen untuk memberikan solusi terbaik dengan harga terjangkau dan kualitas yang terjamin. Dengan tim yang kompeten dan berpengalaman, kami melayani berbagai kebutuhan mulai dari pembuatan merchandise custom, layanan printing dan fotokopi, hingga service perangkat IT.
              </p>
              <div className="flex items-center space-x-4">
                <div>
                  <div className="text-2xl font-bold text-blue-600">500+</div>
                  <div className="text-xs text-gray-600">Happy Clients</div>
                </div>
                <div className="w-px h-8 bg-gray-300"></div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">10+</div>
                  <div className="text-xs text-gray-600">Services</div>
                </div>
                <div className="w-px h-8 bg-gray-300"></div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">3+</div>
                  <div className="text-xs text-gray-600">Years</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" 
                  alt="Team SEMUDAH" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-48 h-48 gradient-primary rounded-2xl opacity-20 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 laptop-padding bg-white pt-24 pb-16 px-4 sm:px-6 lg:px-0">
        <div className="laptop-container">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">Nilai-Nilai Kami</span>
            <h2 className="laptop-section-title font-bold mt-2 mb-3">Mengapa Memilih SEMUDAH</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((item, idx) => (
              <div 
                key={idx}
                className="flex items-start pt-4 pb-4 px-4 sm:px-3 lg:px-0 space-x-3 bg-gradient-to-br from-blue-50 to-cyan-50 laptop-card-padding rounded-xl hover:shadow-lg transition-all"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white">
                    <CheckCircleIcon />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-base mb-1 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-0 laptop-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="laptop-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white pt-4 pb-4 px-4 sm:px-3 lg:px-0 rounded-2xl laptop-card-padding shadow-xl">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white mb-4">
                <SparklesIcon />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Visi Kami</h3>
              <p className="text-gray-600 leading-relaxed">
                Menjadi unit produksi terdepan yang menyediakan layanan digital printing dan IT services berkualitas tinggi dengan harga terjangkau untuk mendukung pembelajaran siswa RPL.
              </p>
            </div>

            <div className="bg-white pt-4 pb-4 px-4 sm:px-3 lg:px-0 rounded-2xl laptop-card-padding shadow-xl">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white mb-4">
                <TrendingUpIcon />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Misi Kami</h3>
              <p className="text-gray-600 leading-relaxed">
                Memberikan layanan profesional yang mudah diakses, mengembangkan keterampilan siswa RPL dalam dunia usaha, dan membangun kepercayaan pelanggan melalui kualitas terbaik.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;