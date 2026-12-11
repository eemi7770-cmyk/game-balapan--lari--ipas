import React, { useState } from 'react';
import { BookOpen, Play, Volume2, VolumeX, Award, School, UserCheck } from 'lucide-react';
import { HERO_IMAGE_URL, RUNNER_CHARACTERS, SCHOOL_IDENTITY } from '../data/materials';
import { RunnerCharacterSvg } from './RunnerCharacterSvg';
import { ResilientImage } from './EducationalIllustrations';
import { soundManager } from '../utils/audio';

interface IntroPageProps {
  initialName: string;
  initialClass: string;
  isMuted: boolean;
  onToggleMute: () => void;
  onStartAdventure: (namaSiswa: string, kelas: string) => void;
  onOpenTeacherDashboard: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({
  initialName,
  initialClass,
  isMuted,
  onToggleMute,
  onStartAdventure,
  onOpenTeacherDashboard,
}) => {
  const [namaSiswa, setNamaSiswa] = useState(initialName);
  const [kelas, setKelas] = useState(initialClass || 'V (Lima)');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = namaSiswa.trim();
    const trimmedClass = kelas.trim();

    if (!trimmedName) {
      setErrorMsg('Tuliskan nama lengkapmu terlebih dahulu sebelum memulai petualangan.');
      return;
    }
    if (!trimmedClass) {
      setErrorMsg('Pilih atau tuliskan kelasmu terlebih dahulu.');
      return;
    }

    setErrorMsg('');
    soundManager.playCorrect();
    soundManager.speak(
      `Halo ${trimmedName} dari kelas ${trimmedClass}! Selamat datang di Lari Cerdas Petualangan IPAS. Ayo kita baca materinya dulu sebelum berlomba!`,
      undefined,
      0.98
    );
    onStartAdventure(trimmedName, trimmedClass);
  };

  return (
    <div className="space-y-8">
      {/* Scenic Hero Stage */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-100 border border-sky-200 shadow-sm">
        {/* Animated Sky Clouds & Waving Indonesian Red-and-White Flag */}
        <div className="absolute inset-x-0 top-0 h-28 pointer-events-none overflow-hidden">
          <div className="animate-cloud absolute top-4 left-8 w-28 h-10 bg-white/85 rounded-full blur-[0.5px]" />
          <div className="animate-cloud absolute top-9 left-52 w-20 h-8 bg-white/75 rounded-full" style={{ animationDelay: '2s' }} />
          <div className="animate-cloud absolute top-5 right-48 w-32 h-11 bg-white/80 rounded-full" style={{ animationDelay: '4s' }} />

          {/* Bendera Merah Putih */}
          <div className="absolute top-4 right-6 flex items-start">
            <div className="w-1.5 h-20 bg-slate-700 rounded-full" />
            <div className="animate-flag w-16 h-10 rounded-r-sm overflow-hidden shadow-sm border border-slate-300/60">
              <div className="h-1/2 bg-rose-600" />
              <div className="h-1/2 bg-white" />
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-stretch">
          {/* Left Hero Copy & Identity Form */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white/95 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white shadow-sm">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <p className="text-xs sm:text-sm font-semibold text-rose-700 tracking-wide">
                  {SCHOOL_IDENTITY.schoolName} · Tahun Pelajaran {SCHOOL_IDENTITY.academicYear}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (isMuted) {
                      onToggleMute();
                    } else {
                      soundManager.speak(
                        'Selamat datang di Lari Cerdas Petualangan IPAS, SDN 02 Sungai Kunyit, karya Ibu Emi Surahmi. Baca materinya, jawab soalnya, jadilah juara!'
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isMuted ? 'Suara Nonaktif' : 'Dengar Sambutan'}</span>
                </button>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-slate-900 leading-tight text-balance">
                {SCHOOL_IDENTITY.gameTitle}
              </h1>
              <p className="mt-2 text-base sm:text-lg font-semibold text-emerald-700">
                {SCHOOL_IDENTITY.slogan}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-600">
                <div>
                  <span className="text-slate-400">Mata Pelajaran:</span>{' '}
                  <strong className="text-slate-800">{SCHOOL_IDENTITY.subject}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Kelas / Fase:</span>{' '}
                  <strong className="text-slate-800">
                    {SCHOOL_IDENTITY.grade} · Fase {SCHOOL_IDENTITY.phase}
                  </strong>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400">Karya Guru:</span>{' '}
                  <strong className="text-slate-800">{SCHOOL_IDENTITY.teacherName}</strong>
                </div>
              </div>
            </div>

            {/* Required Student Identity Form */}
            <form onSubmit={handleSubmit} className="mt-6 pt-5 border-t border-slate-200 space-y-4">
              <div>
                <label htmlFor="student-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  1. Nama Lengkap Siswa <span className="text-rose-600">*</span>
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={namaSiswa}
                  onChange={(e) => {
                    setNamaSiswa(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Contoh: Ahmad Rizki Pratama"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-base"
                />
              </div>

              <div>
                <label htmlFor="student-class" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  2. Kelas <span className="text-rose-600">*</span>
                </label>
                <select
                  id="student-class"
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-base"
                >
                  <option value="V (Lima)">V (Lima)</option>
                  <option value="V A">V A</option>
                  <option value="V B">V B</option>
                  <option value="V C">V C</option>
                </select>
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white font-display font-bold text-lg shadow-sm transition-all cursor-pointer whitespace-nowrap"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>MULAI PETUALANGAN</span>
              </button>
            </form>
          </div>

          {/* Right Hero Visual: 3D Cartoon Artwork + Animated Track & Runners */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border-2 border-white shadow-sm bg-sky-100">
              <ResilientImage
                src={HERO_IMAGE_URL}
                alt="Anak-anak SD bersiap lomba lari di lintasan warna-warni dengan pemandangan alam Indonesia dan bendera Merah Putih"
                className="w-full h-full object-cover"
                fallbackTitle="Arena Lari Cerdas Petualangan IPAS"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent p-5 text-white">
                <p className="text-sm font-semibold">
                  Materi: 1. Daratan &amp; Lautan di Indonesia · 2. Ekosistem dan Komponennya
                </p>
              </div>
            </div>

            {/* Colorful Mini Athletic Track Preview with Animated Runners */}
            <div className="rounded-2xl bg-white/95 border border-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-slate-600">
                  Tim Pelari Cilik SDN 02 Sungai Kunyit Bersiap di Garis Start
                </p>
                <span className="text-xs font-mono text-emerald-700 font-semibold">4 Pelari Siap</span>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-slate-200">
                <div className="grid grid-cols-4 bg-gradient-to-r from-rose-500 via-amber-400 via-emerald-500 to-sky-500 h-2" />
                <div className="grid grid-cols-4 gap-2 bg-slate-50 px-3 py-2 items-center">
                  {RUNNER_CHARACTERS.map((runner, idx) => (
                    <div key={runner.id} className="flex flex-col items-center">
                      <RunnerCharacterSvg
                        character={runner}
                        motion={idx % 2 === 0 ? 'run' : 'idle'}
                        size={60}
                      />
                      <span className="text-xs font-semibold text-slate-700">{runner.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Clear Journey Cards (No nested borders, crisp spacing) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900">1. Baca Materi Dua Bab</h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            Pelajari Daratan &amp; Lautan Indonesia serta Ekosistem dengan ilustrasi kartun 3D dan suara narator bahasa Indonesia.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center mb-4">
            <Award className="w-6 h-6" />
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900">2. Balapan 20 Soal IPAS</h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            Pilih pelarimu, dengarkan soal, dan jawab dengan tepat agar pelarimu melesat cepat mencapai garis finis.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <School className="w-6 h-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900">3. Nilai Otomatis ke Guru</h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Setelah mencapai finis, nilai langsung terhitung otomatis dan terkirim ke laporan Google Sheets Ibu Guru.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenTeacherDashboard}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
          >
            <UserCheck className="w-4 h-4" />
            <span>Buka Laporan Nilai Guru</span>
          </button>
        </div>
      </section>
    </div>
  );
};
