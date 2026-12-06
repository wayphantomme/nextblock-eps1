const products = [
  {
    name: "Buket Mawar Merah",
    price: "Rp 150.000",
    desc: "Buket mawar merah segar, cocok untuk hadiah romantis",
    img: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=400&h=300&fit=crop",
  },
  {
    name: "Rangkaian Bunga Meja",
    price: "Rp 200.000",
    desc: "Percantik meja dengan rangkaian bunga warna-warni",
    img: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=400&h=300&fit=crop",
  },
  {
    name: "Bunga Papan Duka",
    price: "Rp 500.000",
    desc: "Ungkapkan belasungkawa dengan rangkaian bunga papan",
    img: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=400&h=300&fit=crop",
  },
  {
    name: "Bunga Papan Selamat",
    price: "Rp 450.000",
    desc: "Rayakan pencapaian dengan bunga papan penuh warna",
    img: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=400&h=300&fit=crop",
  },
  {
    name: "Karangan Bunga Wisuda",
    price: "Rp 300.000",
    desc: "Karangan bunga spesial untuk wisudawan/wisudawati",
    img: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=400&h=300&fit=crop",
  },
  {
    name: "Dekorasi Pernikahan",
    price: "mulai Rp 2.000.000",
    desc: "Wujudkan pernikahan impian dengan dekorasi bunga indah",
    img: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400&h=300&fit=crop",
  },
];

const testimonials = [
  {
    text: "Bunga wisuda anakku cantik banget! Pesan pagi, siang sudah sampai. Recommended!",
    name: "Ibu Sari, Denpasar",
  },
  {
    text: "Dekorasi pernikahan kami luar biasa, beyond expectation. Terima kasih Bunga Nusantara!",
    name: "Aditya & Rina",
  },
  {
    text: "Buket mawarnya segar dan wangi, pacarku senang banget. Pasti pesan lagi!",
    name: "Budi, Kuta",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen font-sans" style={{ color: "#3a1a2a" }}>
      {/* ── Hero ── */}
      <section
        className="relative flex items-center justify-center min-h-screen"
        style={{ minHeight: "100svh" }}
      >
        <img
          src="https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=1600&h=900&fit=crop"
          alt="Bunga segar Bunga Nusantara"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(120, 30, 60, 0.55)" }}
        />
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#ffd6e0" }}
          >
            Bunga Nusantara
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold leading-tight mb-6"
            style={{ color: "#fff" }}
          >
            Rangkaian Bunga Segar untuk Setiap Momen Spesial
          </h1>
          <p
            className="text-lg mb-8"
            style={{ color: "#ffd6e0", lineHeight: 1.7 }}
          >
            Toko bunga segar dan rangkaian bunga terpercaya di Denpasar, Bali.
            Dari buket romantis hingga dekorasi pernikahan impian — semuanya ada
            di sini.
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-semibold rounded-full px-8 py-3 text-base transition-transform hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #e8647a, #c94b6a)",
              color: "#fff",
              boxShadow: "0 4px 20px rgba(201,75,106,0.4)",
            }}
          >
            Pesan Sekarang 🌸
          </a>
        </div>
      </section>

      {/* ── Products ── */}
      <section
        id="produk"
        className="py-20 px-4"
        style={{ background: "#fff9fb" }}
      >
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-3xl font-bold text-center mb-3"
            style={{ color: "#c94b6a" }}
          >
            Produk Kami
          </h2>
          <p
            className="text-center mb-12 text-base"
            style={{ color: "#8a4a60" }}
          >
            Bunga segar pilihan untuk setiap momen
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl overflow-hidden flex flex-col"
                style={{
                  background: "#fff",
                  boxShadow: "0 4px 20px rgba(201,75,106,0.1)",
                  border: "1px solid #f9d0dc",
                }}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full object-cover"
                  style={{ height: "180px" }}
                />
                <div className="p-4 flex flex-col flex-1">
                  <h3
                    className="font-semibold text-sm md:text-base mb-1"
                    style={{ color: "#3a1a2a" }}
                  >
                    {p.name}
                  </h3>
                  <p
                    className="font-bold text-base mb-2"
                    style={{ color: "#c94b6a" }}
                  >
                    {p.price}
                  </p>
                  <p
                    className="text-xs md:text-sm mb-4 flex-1"
                    style={{ color: "#7a4a5a", lineHeight: 1.5 }}
                  >
                    {p.desc}
                  </p>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center text-sm font-semibold rounded-full px-4 py-2 transition-transform hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #e8647a, #c94b6a)",
                      color: "#fff",
                    }}
                  >
                    Pesan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section
        id="tentang"
        className="py-20 px-4"
        style={{ background: "#fdf0f4" }}
      >
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 8px 32px rgba(201,75,106,0.15)" }}>
            <img
              src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=600&h=500&fit=crop"
              alt="Toko Bunga Nusantara"
              className="w-full object-cover"
              style={{ height: "380px" }}
            />
          </div>
          <div>
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-3"
              style={{ color: "#e8647a" }}
            >
              Tentang Kami
            </p>
            <h2
              className="text-3xl font-bold mb-5"
              style={{ color: "#c94b6a" }}
            >
              Bunga Nusantara
            </h2>
            <p
              className="mb-4 leading-7"
              style={{ color: "#5a2a3a" }}
            >
              Bunga Nusantara berdiri sejak 2015 di Denpasar, Bali. Kami
              percaya setiap bunga membawa pesan dan emosi tersendiri.
            </p>
            <p
              className="mb-4 leading-7"
              style={{ color: "#5a2a3a" }}
            >
              Dengan pengalaman lebih dari 9 tahun, kami telah melayani ribuan
              pelanggan untuk berbagai momen — dari pernikahan, wisuda, ulang
              tahun, hingga ungkapan duka cita.
            </p>
            <p
              className="leading-7"
              style={{ color: "#5a2a3a" }}
            >
              Semua bunga kami dipilih segar setiap hari langsung dari kebun
              lokal Bali.
            </p>
            <div className="flex gap-4 mt-8">
              {[
                { num: "9+", label: "Tahun Pengalaman" },
                { num: "5000+", label: "Pelanggan Puas" },
                { num: "50+", label: "Jenis Produk" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "#c94b6a" }}
                  >
                    {s.num}
                  </div>
                  <div className="text-xs mt-1" style={{ color: "#8a4a60" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-4" style={{ background: "#fff9fb" }}>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-3xl font-bold text-center mb-3"
            style={{ color: "#c94b6a" }}
          >
            Kata Pelanggan
          </h2>
          <p
            className="text-center mb-12"
            style={{ color: "#8a4a60" }}
          >
            Kepuasan pelanggan adalah kebanggaan kami
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-6 flex flex-col"
                style={{
                  background: "#fff",
                  boxShadow: "0 4px 20px rgba(201,75,106,0.1)",
                  border: "1px solid #f9d0dc",
                }}
              >
                <div
                  className="text-2xl mb-3"
                  style={{ color: "#e8647a" }}
                >
                  ❝
                </div>
                <p
                  className="text-sm leading-6 flex-1 mb-4"
                  style={{ color: "#5a2a3a" }}
                >
                  {t.text}
                </p>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#c94b6a" }}
                >
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section
        id="kontak"
        className="py-20 px-4"
        style={{ background: "#fdf0f4" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-3xl font-bold mb-3"
            style={{ color: "#c94b6a" }}
          >
            Hubungi Kami
          </h2>
          <p className="mb-10" style={{ color: "#8a4a60" }}>
            Kami siap melayani pesanan dan pertanyaan Anda
          </p>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div
              className="rounded-2xl p-6"
              style={{
                background: "#fff",
                boxShadow: "0 4px 20px rgba(201,75,106,0.1)",
                border: "1px solid #f9d0dc",
              }}
            >
              <h3
                className="font-semibold mb-4 text-base"
                style={{ color: "#c94b6a" }}
              >
                📍 Lokasi & Jam Buka
              </h3>
              <p className="text-sm mb-2" style={{ color: "#5a2a3a" }}>
                Jl. Teuku Umar No. 45, Denpasar, Bali
              </p>
              <p className="text-sm mb-1" style={{ color: "#5a2a3a" }}>
                <span className="font-medium">Senin–Sabtu:</span> 08.00–20.00
              </p>
              <p className="text-sm" style={{ color: "#5a2a3a" }}>
                <span className="font-medium">Minggu:</span> 09.00–17.00
              </p>
            </div>
            <div
              className="rounded-2xl p-6"
              style={{
                background: "#fff",
                boxShadow: "0 4px 20px rgba(201,75,106,0.1)",
                border: "1px solid #f9d0dc",
              }}
            >
              <h3
                className="font-semibold mb-4 text-base"
                style={{ color: "#c94b6a" }}
              >
                📞 Kontak
              </h3>
              <p className="text-sm mb-3" style={{ color: "#5a2a3a" }}>
                <span className="font-medium">Email:</span>{" "}
                <a
                  href="mailto:bunga.nusantara@email.com"
                  style={{ color: "#e8647a" }}
                >
                  bunga.nusantara@email.com
                </a>
              </p>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold rounded-full px-5 py-2.5 text-sm transition-transform hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #e8647a, #c94b6a)",
                  color: "#fff",
                }}
              >
                💬 Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-8 text-center text-sm"
        style={{
          background: "linear-gradient(135deg, #c94b6a 0%, #8a2a45 100%)",
          color: "#ffd6e0",
        }}
      >
        <p>© 2024 Bunga Nusantara. Semua hak dilindungi.</p>
        <p className="mt-1" style={{ color: "#fca5b8" }}>
          🌸 Dibuat dengan cinta dari Bali
        </p>
      </footer>
    </main>
  );
}
