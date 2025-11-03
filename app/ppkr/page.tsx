// app/ppkr/page.tsx
import Link from 'next/link';

export default function PpkrProfilePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 md:px-8 py-8">
      <div className="mb-6">
        <Link href="/" className="text-sm text-slate-500 hover:text-emerald-600">
          ← Kembali ke Beranda
        </Link>
      </div>

      <section className="rounded-2xl bg-white/80 dark:bg-slate-900/80 shadow p-6 md:p-10 backdrop-blur">
        <h1 className="text-3xl font-semibold mb-4">
          Profil Pabrik Pengolahan Karet (PPKR)
        </h1>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          PPKR adalah unit kerja PT Perkebunan Nusantara IV Regional III yang berfokus pada
          pengolahan lateks/koagulum menjadi produk karet bermutu. Operasional menerapkan
          <strong> Good Manufacturing Practices</strong>, sistem mutu berbasis laboratorium, dan
          standar keselamatan kerja yang ketat.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">📍 Lokasi & Kapasitas</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Berlokasi di <strong>Regional Riau</strong>, dengan kapasitas terpasang hingga
              <strong> 30–60 ton karet basah per hari</strong> (dapat disesuaikan data aktual).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🏭 Proses Utama</h2>
            <ul className="list-disc list-inside text-slate-600 dark:text-slate-400">
              <li>Penerimaan bahan baku (lateks/koagulum) & pengujian mutu awal.</li>
              <li>Pencucian, penggilingan, pembentukan lembaran/balok.</li>
              <li>Pengeringan, sortasi, pengepakan, dan penyimpanan.</li>
              <li>QC laboratorium: PRI, Dirt, Ash, VFA, Mooney, dsb.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🌱 Keberlanjutan</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Pengelolaan limbah cair/udara sesuai regulasi, pemakaian energi efisien,
              dan kemitraan dengan pemasok untuk traceability bahan baku.
            </p>
          </div>
        </div>
      </section>
    </main>