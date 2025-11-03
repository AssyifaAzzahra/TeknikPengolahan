'use client';

import { ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function GalleryPage() {
  const photos = [
    { src: '/images/home1.jpg', alt: 'Dokumentasi tim 1' },
    { src: '/images/home2.jpg', alt: 'Dokumentasi tim 2' },
    // Tambah foto lain jika ada:
    // { src: '/images/home3.jpg', alt: 'Dokumentasi tim 3' },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Dokumentasi Tim</h1>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>
      <p className="text-sm text-slate-500 mt-1">
        Kumpulan foto kegiatan & momen kebersamaan tim Teknik & Pengolahan.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, idx) => (
          <motion.figure
            key={idx}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900"
          >
            <div className="relative aspect-video w-full">
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <figcaption className="absolute left-3 right-3 bottom-3 translate-y-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                <div className="backdrop-blur-md bg-black/40 text-white px-3 py-2 rounded-xl flex items-center justify-between shadow-lg">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{p.alt}</div>
                    <div className="text-[11px] opacity-80 truncate">Teknik & Pengolahan</div>
                  </div>
                  <ImageIcon className="w-4 h-4 opacity-80 shrink-0" />
                </div>
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>
    </div>
  );
}
