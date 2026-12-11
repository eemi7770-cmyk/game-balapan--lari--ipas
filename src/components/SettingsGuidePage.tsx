import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Loader2, Save, Send } from 'lucide-react';
import { GOOGLE_APPS_SCRIPT_CODE } from '../data/appsScriptCode';
import { SCHOOL_IDENTITY } from '../data/materials';
import { RaceResult, TeacherConfig } from '../types';
import {
  DEFAULT_TEACHER_PIN,
  DEFAULT_WEB_APP_URL,
  formatTanggalIndonesia,
  submitScoreToGoogleSheets,
} from '../utils/sheets';

interface SettingsGuidePageProps {
  config: TeacherConfig;
  onSaveConfig: (next: TeacherConfig) => void;
}

export const SettingsGuidePage: React.FC<SettingsGuidePageProps> = ({
  config,
  onSaveConfig,
}) => {
  const [webAppUrl, setWebAppUrl] = useState(config.webAppUrl || DEFAULT_WEB_APP_URL);
  const [teacherPin, setTeacherPin] = useState(config.teacherPin || DEFAULT_TEACHER_PIN);
  const [saveMessage, setSaveMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const [testing, setTesting] = useState(false);
  const [testStatus, setTestStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedUrl = webAppUrl.trim() || DEFAULT_WEB_APP_URL;
    const cleanedPin = teacherPin.trim() || DEFAULT_TEACHER_PIN;
    setWebAppUrl(cleanedUrl);
    setTeacherPin(cleanedPin);
    onSaveConfig({
      webAppUrl: cleanedUrl,
      teacherPin: cleanedPin,
    });
    setSaveMessage('Pengaturan URL Web App dan PIN Guru berhasil disimpan.');
    window.setTimeout(() => setSaveMessage(''), 4000);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = GOOGLE_APPS_SCRIPT_CODE;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleTestSend = async () => {
    const targetUrl = webAppUrl.trim();
    if (!targetUrl) {
      setTestStatus({
        ok: false,
        text: 'Masukkan URL Web App Google Apps Script terlebih dahulu.',
      });
      return;
    }
    setTesting(true);
    setTestStatus(null);

    const sampleResult: RaceResult = {
      submissionId: `test-${Date.now()}`,
      timestampIso: new Date().toISOString(),
      formattedDate: formatTanggalIndonesia(new Date()),
      namaSekolah: SCHOOL_IDENTITY.schoolName,
      namaGuru: SCHOOL_IDENTITY.teacherName,
      namaSiswa: 'Contoh Uji Coba Siswa',
      kelas: 'V A',
      mataPelajaran: SCHOOL_IDENTITY.subject,
      materi: SCHOOL_IDENTITY.materialsLabel,
      jumlahSoal: 20,
      jawabanBenar: 18,
      jawabanSalah: 2,
      nilaiAkhir: 90,
      persentase: 90,
      predikat: 'Sangat Baik',
      waktuDetik: 185,
      waktuFormatted: '03:05',
      logs: [],
    };

    const res = await submitScoreToGoogleSheets(targetUrl, sampleResult);
    setTesting(false);
    setTestStatus({
      ok: res.success,
      text: res.success
        ? 'Berhasil! Data uji coba sudah terkirim ke Google Sheets Anda. Silakan cek baris baru di Spreadsheet.'
        : `Gagal mengirim: ${res.message}`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Form Pengaturan URL & PIN Guru */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            Pengaturan Guru · {SCHOOL_IDENTITY.schoolName}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Integrasi Google Sheets &amp; Pengaturan Guru
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Hubungkan game dengan Google Sheets milik Ibu {SCHOOL_IDENTITY.teacherName} agar nilai seluruh siswa terekam otomatis.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label htmlFor="webapp-url" className="block text-sm font-semibold text-slate-800 mb-1.5">
              URL Web App Google Apps Script
            </label>
            <input
              id="webapp-url"
              type="url"
              value={webAppUrl}
              onChange={(e) => setWebAppUrl(e.target.value)}
              placeholder="https://script.google.com/macros/s/AKfycb.../exec"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <p className="text-xs text-slate-500 mt-1">
              Tempel URL berakhiran <code>/exec</code> hasil Deploy Web App dari Google Apps Script.
            </p>
          </div>

          <div className="max-w-xs">
            <label htmlFor="pin-setting" className="block text-sm font-semibold text-slate-800 mb-1.5">
              PIN Akses Dashboard Guru
            </label>
            <input
              id="pin-setting"
              type="text"
              value={teacherPin}
              onChange={(e) => setTeacherPin(e.target.value)}
              minLength={4}
              placeholder="2026"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 font-mono text-base focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {saveMessage && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-900">
              {saveMessage}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-sm sm:text-base cursor-pointer whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Pengaturan</span>
            </button>

            <button
              type="button"
              onClick={handleTestSend}
              disabled={testing}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-display font-bold text-sm sm:text-base cursor-pointer whitespace-nowrap"
            >
              {testing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Uji Kirim Nilai ke Google Sheets</span>
            </button>
          </div>

          {testStatus && (
            <div
              className={`rounded-xl p-4 border text-sm ${
                testStatus.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              {testStatus.text}
            </div>
          )}
        </form>
      </section>

      {/* Petunjuk Langkah Demi Langkah */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
          Petunjuk Pemasangan &amp; Penggunaan Google Sheets
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-1.5">
            <p className="font-display font-bold text-slate-900">1. Cara Membuat Google Sheets</p>
            <p className="leading-relaxed">
              Buka Google Drive atau Google Sheets (<code>sheets.google.com</code>), klik <strong>Blank / Kosong</strong>, lalu beri judul file misalnya <strong>Nilai IPAS Kelas 5 SDN 02 Sungai Kunyit</strong>. Kolom 1 sampai 14 akan dibuat otomatis oleh skrip.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-1.5">
            <p className="font-display font-bold text-slate-900">2. Cara Memasang Kode Apps Script</p>
            <p className="leading-relaxed">
              Di Google Sheets, klik menu <strong>Extensions (Ekstensi)</strong> → <strong>Apps Script</strong>. Hapus semua kode bawaan, lalu tempel kode lengkap di bawah ini dan klik ikon <strong>Save (Simpan)</strong>.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-1.5">
            <p className="font-display font-bold text-slate-900">3. Cara Menerbitkan sebagai Web App</p>
            <p className="leading-relaxed">
              Klik tombol biru <strong>Deploy</strong> → <strong>New deployment</strong>. Pilih tipe <strong>Web app</strong>. Pada bagian <em>Execute as</em> pilih <strong>Me</strong>, dan pada <em>Who has access</em> pilih <strong>Anyone (Siapa saja)</strong>. Klik <strong>Deploy</strong> dan berikan izin akses (Authorize).
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-1.5">
            <p className="font-display font-bold text-slate-900">4. Cara Memasukkan URL &amp; Menguji</p>
            <p className="leading-relaxed">
              Salin <strong>Web app URL</strong> (berakhiran <code>/exec</code>), tempel ke kotak URL di atas, lalu klik <strong>Simpan Pengaturan</strong> dan tekan <strong>Uji Kirim Nilai ke Google Sheets</strong> untuk memastikan data masuk otomatis.
            </p>
          </div>
        </div>

        {/* Copyable Google Apps Script Code */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Kode Google Apps Script Lengkap (Siap Salin)
            </h3>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Kode Tersalin!' : 'Salin Kode Apps Script'}</span>
            </button>
          </div>

          <pre className="rounded-2xl bg-slate-900 text-slate-100 p-5 overflow-x-auto text-xs font-mono leading-relaxed max-h-[420px]">
            <code>{GOOGLE_APPS_SCRIPT_CODE}</code>
          </pre>

          <p className="text-xs text-slate-500 inline-flex items-center gap-1.5">
            <ExternalLink className="w-3.5 h-3.5" />
            <span>
              Kolom otomatis di Sheet: Nomor, Tanggal dan Waktu, Nama Sekolah, Nama Guru, Nama Siswa, Kelas, Mata Pelajaran, Materi, Jumlah Soal, Jawaban Benar, Jawaban Salah, Nilai Akhir, Predikat, Waktu Pengerjaan.
            </span>
          </p>
        </div>
      </section>
    </div>
  );
};
