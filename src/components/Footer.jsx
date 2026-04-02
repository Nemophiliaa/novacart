const Footer = () => {
  return (
    <footer className="font-primary border-t border-slate-500/15 mt-7">
      {/* Links */}
      <div className="w-[90%] max-w-7xl mx-auto py-12 grid grid-cols-2 gap-10 md:grid-cols-4">
        {/* Tentang */}
        <div>
          <h2 className="font-semibold tracking-wide mb-4">TENTANG</h2>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Tentang Kami
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Karir
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Blog
              </a>
            </li>
          </ul>
        </div>

        {/* Layanan */}
        <div>
          <h2 className="font-semibold tracking-wide mb-4">LAYANAN</h2>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Semua Produk
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Promo
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Voucher
              </a>
            </li>
          </ul>
        </div>

        {/* Bantuan */}
        <div>
          <h2 className="font-semibold tracking-wide mb-4">BANTUAN</h2>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Pusat Bantuan
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Kebijakan Privasi
              </a>
            </li>
            <li>
              <a href="#" className="text-slate-500 transition-all duration-200 hover:text-black">
                Syarat & Ketentuan
              </a>
            </li>
          </ul>
        </div>

        {/* Ikuti Kami */}
        <div>
          <h2 className="font-medium tracking-wide mb-4">IKUTI KAMI</h2>
          <ul className="space-y-2">
            <li>
              <a href="#" className="flex items-center gap-2 text-slate-500 transition-all duration-200 hover:text-black">
                <i className="bi bi-instagram"></i>
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center gap-2 text-slate-500 transition-all duration-200 hover:text-black">
                <i className="bi bi-facebook"></i>
                Facebook
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center gap-2 text-slate-500 transition-all duration-200 hover:text-black">
                <i className="bi bi-twitter-x"></i>
                Twitter
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-slate-500 text-center text-sm py-6 border-t border-slate-500/15">
        <p>&copy; 2024 NovaCart. Semua hak dilindungi.</p>
      </div>

    </footer>
  )
}

export default Footer