// app/ppis/page.tsx
import Link from 'next/link';

export default function PpisProfilePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 md:px-8 py-8">
      <div className="mb-6">
        <Link href="/" className="text-sm text-slate-500 hover:text-emerald-600">
          ← Kembali ke Beranda
        </Link>
      </div>

      <section className="rounded-2xl bg-white/80 dark:bg-slate-900/80 shadow p-6 md:p-10 backdrop-blur">
        <h1 className="text-3xl font-semibold mb-4">Profil Pabrik Pengolahan Inti Sawit (PPIS)</h1>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          Pabrik Pengolahan Inti Sawit (PPIS) merupakan unit kerja strategis di bawah 
          PT Perkebunan Nusantara IV Regional III yang berfokus pada pengolahan inti sawit 
          menjadi produk turunan bernilai tambah tinggi. PPIS memiliki peran penting dalam 
          mendukung rantai pasok industri minyak sawit nasional dengan menerapkan 
          standar operasional berbasis <span className="font-medium text-slate-700">Good Manufacturing Practices (GMP)</span>, 
          efisiensi energi, dan keberlanjutan lingkungan.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">📍 Lokasi & Kapasitas</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Berlokasi di <strong>Provinsi Riau</strong>, PPIS dilengkapi dengan fasilitas produksi 
              modern dengan kapasitas pengolahan hingga <strong>30 ton inti sawit per jam</strong>.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🏭 Kegiatan Utama</h2>
            <ul className="list-disc list-inside text-slate-600 dark:text-slate-400">
              <li>Pengolahan inti sawit menjadi Crude Palm Kernel Oil (CPKO).</li>
              <li>Pemanfaatan limbah padat dan cair secara ramah lingkungan.</li>
              <li>Peningkatan efisiensi proses melalui sistem otomasi industri.</li>
              <li>Pengawasan mutu produk melalui laboratorium terakreditasi.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🌱 Komitmen Keberlanjutan</h2>
            <p className="text-slate-600 dark:text-slate-400">
              PPIS menerapkan kebijakan nol limbah (zero waste policy) dengan 
              memanfaatkan cangkang dan serat sawit sebagai bahan bakar boiler, 
              serta mengolah limbah cair menjadi biogas sebagai sumber energi alternatif.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
