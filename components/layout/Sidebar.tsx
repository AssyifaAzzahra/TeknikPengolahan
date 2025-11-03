'use client';

import React, { useState } from 'react';
import { Home, Factory, ChevronDown, ChevronRight, FolderOpen, FileText, AppWindow } from 'lucide-react';
import { PathKey } from '@/lib/types';
import { cls } from '@/lib/utils';

export default function Sidebar({
  activeKey,
  onSelect,
}: {
  activeKey: PathKey;
  onSelect: (k: PathKey) => void;
}) {
  const [openPengolahan, setOpenPengolahan] = useState(true);
  const [openInvestasi, setOpenInvestasi] = useState(false);
  const [openTeknik, setOpenTeknik] = useState(false);

  return (
    <aside className="rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3 h-fit sticky top-16 text-left">
      <div className="px-3 py-2 mb-2">
        <div className="text-xs uppercase tracking-wide text-slate-500">Navigasi</div>
      </div>

      {/* Home */}
      <button
        onClick={() => onSelect('home')}
        className={cls(
          'w-full flex items-center justify-start gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-left',
          activeKey === 'home' && 'bg-slate-100 dark:bg-slate-800'
        )}
      >
        <Home className="w-4 h-4" />
        <span className="text-sm font-medium">Home</span>
      </button>

      {/* Pengolahan */}
      <div className="mt-2">
        <button
          onClick={() => setOpenPengolahan((v) => !v)}
          className="w-full flex items-center justify-start gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-left"
        >
          {openPengolahan ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <Factory className="w-4 h-4" />
          <span className="text-sm font-semibold">Pengolahan</span>
        </button>

        {openPengolahan && (
          // ⬇️ HAPUS ml-7 supaya rata kiri dengan menu utama
          <div className="mt-1 space-y-1">
            {/* Tukang olah — BUKAN DROPDOWN LAGI */}
            <button
              onClick={() => onSelect('pengolahan/tukangolah' as PathKey)}
              className={cls(
                'w-full flex items-center justify-start gap-2 px-3 py-1.5 rounded-md text-sm hover:bg-slate-50 dark:hover:bg-slate-800 text-left',
                activeKey === ('pengolahan/tukangolah' as PathKey) && 'bg-slate-100 dark:bg-slate-800'
              )}
            >
              <FileText className="w-4 h-4" />
              <span className="font-medium">Tukang olah</span>
            </button>
          </div>
        )}
      </div>

      {/* Investasi & Eksploitasi Pabrik */}
      <div className="mt-2">
        <button
          onClick={() => setOpenInvestasi((v) => !v)}
          className="w-full flex items-center justify-start gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-left"
        >
          {openInvestasi ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <FolderOpen className="w-4 h-4" />
          <span className="text-sm font-semibold">Investasi dan Eksploitasi Pabrik</span>
        </button>
        {openInvestasi && (
          // ⬇️ HAPUS ml-7 supaya rata kiri
          <div className="mt-1 space-y-1">
            <button
              onClick={() => onSelect('investasi/sub-instalasi-pks' as PathKey)}
              className={cls(
                'w-full flex items-center justify-start gap-2 px-3 py-1.5 rounded-md text-sm hover:bg-slate-50 dark:hover:bg-slate-800 text-left',
                activeKey === ('investasi/sub-instalasi-pks' as PathKey) && 'bg-slate-100 dark:bg-slate-800'
              )}
            >
              <FileText className="w-4 h-4" />
              <span className="font-medium">Sub Instalasi PKS</span>
            </button>
          </div>
        )}
      </div>

      {/* Teknik & Infrastruktur */}
      <div className="mt-2">
        <button
          onClick={() => setOpenTeknik((v) => !v)}
          className="w-full flex items-center justify-start gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-left"
        >
          {openTeknik ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <FolderOpen className="w-4 h-4" />
          <span className="text-sm font-semibold">Teknik dan Infrastruktur</span>
        </button>
        {openTeknik && (
          // ⬇️ HAPUS ml-7 supaya rata kiri
          <div className="mt-1 space-y-1">
            <button
              onClick={() => onSelect('teknik/sub' as PathKey)}
              className={cls(
                'w-full flex items-center justify-start gap-2 px-3 py-1.5 rounded-md text-sm hover:bg-slate-50 dark:hover:bg-slate-800 text-left',
                activeKey === ('teknik/sub' as PathKey) && 'bg-slate-100 dark:bg-slate-800'
              )}
            >
              <FileText className="w-4 h-4" />
              <span className="font-medium">Sub Teknik dan Infrastruktur</span>
            </button>
          </div>
        )}
      </div>

      {/* Tekpol Apps (menu baru) */}
      <div className="mt-2">
        <button
          onClick={() => onSelect('tekpol-apps' as PathKey)}
          className={cls(
            'w-full flex items-center justify-start gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-left',
            activeKey === ('tekpol-apps' as PathKey) && 'bg-slate-100 dark:bg-slate-800'
          )}
        >
          <AppWindow className="w-4 h-4" />
          <span className="text-sm font-semibold">Apps HO dan Regional</span>
        </button>
      </div>
    </aside>
  );
}
