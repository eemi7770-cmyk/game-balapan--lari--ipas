import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Download,
  Lock,
  Printer,
  RefreshCw,
  Search,
  Settings,
  Unlock,
} from 'lucide-react';
import { SCHOOL_IDENTITY } from '../data/materials';
import { SheetRecord } from '../types';
import {
  exportRecordsToCsv,
  fetchRecordsFromGoogleSheets,
  loadLocalBackupRecords,
} from '../utils/sheets';

interface TeacherDashboardProps {
  webAppUrl: string;
  expectedPin: string;
  onOpenSettings: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  webAppUrl,
  expectedPin,
  onOpenSettings,
}) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [records, setRecords] = useState<SheetRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [dataSourceLabel, setDataSourceLabel] = useState<'sheets' | 'local' | 'none'>('none');

  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');
  const [materialFilter, setMaterialFilter] = useState('ALL');

  const loadData = async () => {
    setIsLoading(true);
    setLoadError('');

    if (webAppUrl.trim()) {
      const res = await fetchRecordsFromGoogleSheets(webAppUrl);
      if (res.success) {
        setRecords(res.records);
        setDataSourceLabel('sheets');
        setIsLoading(false);
        return;
      }
      setLoadError(res.message || 'Gagal mengambil data dari Google Sheets.');
    } else {
      setLoadError('URL Web App Google Sheets belum diatur. Menampilkan data cadangan perangkat ini (jika ada).');
    }

    const localData = loadLocalBackupRecords();
    setRecords(localData);
    setDataSourceLabel(localData.length > 0 ? 'local' : 'none');
    setIsLoading(false);
  };

  useEffect(() => {
    if (isUnlocked) {
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUnlocked, webAppUrl]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === expectedPin.trim()) {
      setIsUnlocked(true);
      setPinError('');
    } else {
      setPinError('Kode akses guru tidak sesuai. Silakan coba lagi.');
    }
  };

  const uniqueClasses = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => {
      if (r.kelas) set.add(r.kelas);
    });
    return Array.from(set).sort();
  }, [records]);

  const uniqueMaterials = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => {
      if (r.materi) set.add(r.materi);
    });
    return Array.from(set);
  }, [records]);

  const filteredRecords = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return records.filter((r) => {
      const matchName = !query || r.namaSiswa.toLowerCase().includes(query);
      const matchClass = classFilter === 'ALL' || r.kelas === classFilter;
      const matchMat = materialFilter === 'ALL' || r.materi === materialFilter;
      return matchName && matchClass && matchMat;
    });
  }, [records, searchTerm, classFilter, materialFilter]);

  const stats = useMemo(() => {
    if (filteredRecords.length === 0) {
      return {
        totalStudents: 0,
        average: 0,
        highest: 0,
        lowest: 0,
        sangatBaik: 0,
        baik: 0,
        cukup: 0,
        perluBimbingan: 0,
      };
    }

    let sum = 0;
    let max = -Infinity;
    let min = Infinity;
    let sb = 0;
    let b = 0;
    let c = 0;
    let pb = 0;

    filteredRecords.forEach((r) => {
      const score = Number(r.nilaiAkhir) || 0;
      sum += score;
      if (score > max) max = score;
      if (score < min) min = score;

      if (score >= 90) sb += 1;
      else if (score >= 80) b += 1;
      else if (score >= 70) c += 1;
      else pb += 1;
    });

    return {
      totalStudents: filteredRecords.length,
      average: Math.round((sum / filteredRecords.length) * 10) / 10,
      highest: max,
      lowest: min,
      sangatBaik: sb,
      baik: b,
      cukup: c,
      perluBimbingan: pb,
    };
  }, [filteredRecords]);

  const studentsNeedingGuidance = useMemo(
    () => filteredRecords.filter((r) => Number(r.nilaiAkhir) < 70),
    [filteredRecords]
  );

  if (!isUnlocked) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
          <Lock className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Akses Dashboard Guru
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Halaman khusus untuk Ibu {SCHOOL_IDENTITY.teacherName} ({SCHOOL_IDENTITY.schoolName}). Masukkan PIN Guru untuk membuka laporan nilai.
          </p>
        </div>

        <form onSubmit={handlePinSubmit} className="space-y-4">
          <div>
            <label htmlFor="teacher-pin" className="block text-sm font-semibold text-slate-800 mb-1.5">
              PIN / Kode Akses Guru
            </label>
            <input
              id="teacher-pin"
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                if (pinError) setPinError('');
              }}
              placeholder="Masukkan PIN Guru"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 font-mono text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <p className="text-xs text-slate-500 mt-1.5">
              PIN awal standar: <strong className="font-mono">2026</strong> (dapat diubah di menu Pengaturan &amp; Panduan).
            </p>
          </div>

          {pinError && (
            <p className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
              {pinError}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-base cursor-pointer whitespace-nowrap"
          >
            <Unlock className="w-4 h-4" />
            <span>BUKA LAPORAN NILAI</span>
          </button>
        </form>
      </div>
    );
  }

  const maxChartVal = Math.max(
    1,
    stats.sangatBaik,
    stats.baik,
    stats.cukup,
    stats.perluBimbingan
  );

  return (
    <div className="space-y-6">
      {/* Header Laporan */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-rose-700">
            {SCHOOL_IDENTITY.schoolName} · Kelas {SCHOOL_IDENTITY.grade} · Tahun Pelajaran {SCHOOL_IDENTITY.academicYear}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            LAPORAN HASIL BELAJAR SISWA IPAS
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Guru: <strong>{SCHOOL_IDENTITY.teacherName}</strong> · Sumber Data:{' '}
            <strong>
              {dataSourceLabel === 'sheets'
                ? 'Google Sheets (Aktual)'
                : dataSourceLabel === 'local'
                  ? 'Penyimpanan Lokal Browser (Cadangan)'
                  : 'Belum ada data'}
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <button
            type="button"
            onClick={loadData}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Segarkan Data</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Laporan</span>
          </button>

          <button
            type="button"
            onClick={() => exportRecordsToCsv(filteredRecords)}
            disabled={filteredRecords.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor CSV / Excel</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <Settings className="w-4 h-4" />
            <span>Pengaturan Sheets</span>
          </button>
        </div>
      </div>

      {loadError && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-950 text-sm">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Informasi Koneksi Google Sheets</p>
            <p className="text-xs sm:text-sm mt-0.5">{loadError}</p>
          </div>
        </div>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500">Jumlah Siswa Bermain</p>
          <p className="font-mono text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
            {stats.totalStudents}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500">Rata-Rata Kelas</p>
          <p className="font-mono text-3xl font-extrabold text-sky-700 tabular-nums mt-1">
            {stats.average}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500">Nilai Tertinggi</p>
          <p className="font-mono text-3xl font-extrabold text-emerald-600 tabular-nums mt-1">
            {stats.highest}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500">Nilai Terendah</p>
          <p className="font-mono text-3xl font-extrabold text-rose-600 tabular-nums mt-1">
            {stats.lowest}
          </p>
        </div>
      </div>

      {/* Chart + Students Needing Guidance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Grafik Hasil Belajar */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Grafik Hasil Belajar Siswa (Berdasarkan Predikat)
          </h2>
          <div className="space-y-4">
            {[
              { label: 'Sangat Baik (90–100)', count: stats.sangatBaik, color: 'bg-emerald-500' },
              { label: 'Baik (80–89)', count: stats.baik, color: 'bg-sky-500' },
              { label: 'Cukup (70–79)', count: stats.cukup, color: 'bg-amber-500' },
              { label: 'Perlu Bimbingan (< 70)', count: stats.perluBimbingan, color: 'bg-rose-500' },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-slate-700">{bar.label}</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {bar.count} siswa
                  </span>
                </div>
                <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${bar.color} transition-all duration-500`}
                    style={{ width: `${(bar.count / maxChartVal) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daftar Siswa yang Perlu Bimbingan */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
            Daftar Siswa Perlu Bimbingan (&lt; 70)
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Siswa dengan nilai di bawah KKM 70 untuk pendampingan tambahan.
          </p>

          {studentsNeedingGuidance.length === 0 ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
              Semua siswa pada tampilan ini sudah mencapai nilai ≥ 70.
            </div>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {studentsNeedingGuidance.map((s, idx) => (
                <div
                  key={`${s.namaSiswa}-${idx}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-rose-50 border border-rose-200 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{s.namaSiswa}</p>
                    <p className="text-xs text-slate-600">
                      Kelas {s.kelas} · {s.tanggalWaktu}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-rose-700 tabular-nums text-base">
                    {s.nilaiAkhir}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filters & Student Table */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 no-print">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama siswa..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="ALL">Semua Kelas</option>
            {uniqueClasses.map((cls) => (
              <option key={cls} value={cls}>
                Kelas {cls}
              </option>
            ))}
          </select>

          <select
            value={materialFilter}
            onChange={(e) => setMaterialFilter(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="ALL">Semua Materi</option>
            {uniqueMaterials.map((mat) => (
              <option key={mat} value={mat}>
                {mat}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600 text-xs">
                <th className="py-3 px-3 font-semibold">No</th>
                <th className="py-3 px-3 font-semibold">Nama Siswa</th>
                <th className="py-3 px-3 font-semibold">Kelas</th>
                <th className="py-3 px-3 font-semibold text-right">Benar</th>
                <th className="py-3 px-3 font-semibold text-right">Salah</th>
                <th className="py-3 px-3 font-semibold text-right">Nilai</th>
                <th className="py-3 px-3 font-semibold">Predikat</th>
                <th className="py-3 px-3 font-semibold">Tanggal Pengerjaan</th>
                <th className="py-3 px-3 font-semibold text-right">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-slate-500">
                    Belum ada data nilai siswa yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r, idx) => (
                  <tr key={`${r.namaSiswa}-${r.tanggalWaktu}-${idx}`} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono tabular-nums text-slate-600">{idx + 1}</td>
                    <td className="py-3 px-3 font-semibold text-slate-900">{r.namaSiswa}</td>
                    <td className="py-3 px-3 text-slate-700">{r.kelas}</td>
                    <td className="py-3 px-3 font-mono tabular-nums text-right text-emerald-700 font-semibold">
                      {r.jawabanBenar}
                    </td>
                    <td className="py-3 px-3 font-mono tabular-nums text-right text-rose-600 font-semibold">
                      {r.jawabanSalah}
                    </td>
                    <td className="py-3 px-3 font-mono tabular-nums text-right font-bold text-slate-900">
                      {r.nilaiAkhir}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-xs font-semibold ${
                          r.nilaiAkhir >= 90
                            ? 'text-emerald-700'
                            : r.nilaiAkhir >= 80
                              ? 'text-sky-700'
                              : r.nilaiAkhir >= 70
                                ? 'text-amber-700'
                                : 'text-rose-700'
                        }`}
                      >
                        {r.predikat}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-600 font-mono tabular-nums">
                      {r.tanggalWaktu}
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-600 font-mono tabular-nums text-right">
                      {r.waktuPengerjaan}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
