'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowLeft, Factory } from 'lucide-react';
import { PKS_UNITS } from './data';

export default function PksPage() {
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return PKS_UNITS;
    return PKS_UNITS.filter(
      (it) =>
        it.name.toLowerCase().includes(s) ||
        it.lokasi?.toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Daftar Pabrik Kelapa Sawit</h1>
          <p className="text-sm text-slate-500 mt-1">
            Profil 12 PKS — PT Perkebunan Nusantara IV Regional III.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari PKS…"
            className="pl-3 pr-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm outline-none focus:ring-2 ring-emerald-500/40"
          />
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Beranda
          </Link>
        </div>
      </div>

      {/* Grid: setiap kartu = Link ke /pks/[id] */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((it) => (
          <Link
            key={it.id}
            href={`/pks/${it.id}`}
            className="text-left group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 p-4 hover:shadow-md hover:border-emerald-300/70 transition focus:outline-none focus:ring-2 ring-emerald-500/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Factory className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-semibold leading-tight truncate">
                    {it.name}
                  </h3>
                </div>
                {it.lokasi && (
                  <p className="text-sm text-slate-500 mt-1 truncate">
                    {it.lokasi}
                  </p>
                )}
                {it.kapasitas && (
                  <span className="mt-2 inline-flex px-2 py-0.5 rounded-md text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    Kapasitas: {it.kapasitas}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}

        {list.length === 0 && (
          <div className="col-span-full text-center text-slate-500 py-10">
            Tidak ada PKS yang cocok.
          </div>
        )}
      </div>
    </div>
  );
}
