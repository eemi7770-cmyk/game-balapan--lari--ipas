import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { READING_SECTIONS, RUNNER_CHARACTERS, SCHOOL_IDENTITY } from './data/materials';
import { AppView, RaceResult, StudentSession, TeacherConfig } from './types';
import { soundManager } from './utils/audio';
import { loadTeacherConfig, saveTeacherConfig } from './utils/sheets';
import { IntroPage } from './components/IntroPage';
import { ReadingModule } from './components/ReadingModule';
import { RaceArena } from './components/RaceArena';
import { FinishPage } from './components/FinishPage';
import { TeacherDashboard } from './components/TeacherDashboard';
import { SettingsGuidePage } from './components/SettingsGuidePage';

export default function App() {
  const [view, setView] = useState<AppView>('INTRO');
  const [isMuted, setIsMuted] = useState(false);

  const [session, setSession] = useState<StudentSession>({
    namaSiswa: '',
    kelas: 'V (Lima)',
    selectedRunnerId: RUNNER_CHARACTERS[0].id,
    bab1Read: false,
    bab2Read: false,
  });

  const [completedReadingIds, setCompletedReadingIds] = useState<string[]>([]);
  const [lastResult, setLastResult] = useState<RaceResult | null>(null);
  const [teacherConfig, setTeacherConfig] = useState<TeacherConfig>(() => loadTeacherConfig());
  const [navNotice, setNavNotice] = useState('');

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundManager.setMuted(next);
  };

  const hasCompletedReading =
    session.bab1Read && session.bab2Read;

  const handleReadingProgress = (ids: string[]) => {
    setCompletedReadingIds(ids);
    const bab1All = READING_SECTIONS.filter((s) => s.chapter === 1).every((s) =>
      ids.includes(s.id)
    );
    const bab2All = READING_SECTIONS.filter((s) => s.chapter === 2).every((s) =>
      ids.includes(s.id)
    );
    setSession((prev) => ({
      ...prev,
      bab1Read: prev.bab1Read || bab1All,
      bab2Read: prev.bab2Read || bab2All,
    }));
  };

  const handleNavigate = (target: AppView) => {
    soundManager.stopSpeech();
    setNavNotice('');

    if (target === 'READING') {
      if (!session.namaSiswa.trim()) {
        setView('INTRO');
        setNavNotice('Isi Nama Lengkap dan Kelas terlebih dahulu di halaman awal sebelum membaca materi.');
        return;
      }
      setView('READING');
      return;
    }

    if (target === 'RACE') {
      if (!session.namaSiswa.trim()) {
        setView('INTRO');
        setNavNotice('Isi Nama Lengkap dan Kelas terlebih dahulu di halaman awal.');
        return;
      }
      if (!hasCompletedReading) {
        setView('READING');
        setNavNotice('Baca materi Bab 1 dan Bab 2 terlebih dahulu lalu tekan "SAYA SUDAH MEMBACA" untuk masuk arena balapan.');
        return;
      }
      setView('RACE');
      return;
    }

    setView(target);
  };

  const handleStartAdventure = (namaSiswa: string, kelas: string) => {
    setNavNotice('');
    setSession((prev) => ({
      ...prev,
      namaSiswa,
      kelas,
    }));
    setView('READING');
  };

  const handleFinishReading = () => {
    setNavNotice('');
    setSession((prev) => ({
      ...prev,
      bab1Read: true,
      bab2Read: true,
    }));
    setView('RACE');
  };

  const handleFinishRace = (result: RaceResult) => {
    setLastResult(result);
    setView('FINISH');
  };

  const handleSaveConfig = (next: TeacherConfig) => {
    setTeacherConfig(next);
    saveTeacherConfig(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('INTRO')}
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lari Cerdas IPAS
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => handleNavigate('INTRO')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'INTRO' ? 'text-rose-600 font-semibold' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('READING')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'READING' ? 'text-rose-600 font-semibold' : ''
              }`}
            >
              Bahan Bacaan
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('RACE')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'RACE' ? 'text-rose-600 font-semibold' : ''
              }`}
            >
              Arena Lomba
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('TEACHER_DASHBOARD')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'TEACHER_DASHBOARD' ? 'text-rose-600 font-semibold' : ''
              }`}
            >
              Laporan Guru
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('SETTINGS_GUIDE')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'SETTINGS_GUIDE' ? 'text-rose-600 font-semibold' : ''
              }`}
            >
              Pengaturan Sheets
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleToggleMute}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isMuted
                  ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isMuted ? 'Suara Mati' : 'Suara Aktif'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Nav Row (keeps within 15% cap cleanly on small screens) */}
        <div className="md:hidden border-t border-slate-100 px-3 py-2 flex items-center gap-3 overflow-x-auto text-xs font-semibold text-slate-600">
          <button type="button" onClick={() => handleNavigate('INTRO')} className="whitespace-nowrap shrink-0">
            Beranda
          </button>
          <button type="button" onClick={() => handleNavigate('READING')} className="whitespace-nowrap shrink-0">
            Bacaan
          </button>
          <button type="button" onClick={() => handleNavigate('RACE')} className="whitespace-nowrap shrink-0">
            Arena
          </button>
          <button type="button" onClick={() => handleNavigate('TEACHER_DASHBOARD')} className="whitespace-nowrap shrink-0">
            Laporan Guru
          </button>
          <button type="button" onClick={() => handleNavigate('SETTINGS_GUIDE')} className="whitespace-nowrap shrink-0">
            Sheets
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {navNotice && (
          <div
            role="status"
            className="mb-6 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-3.5 text-sm font-medium text-amber-950"
          >
            {navNotice}
          </div>
        )}

        {view === 'INTRO' && (
          <IntroPage
            initialName={session.namaSiswa}
            initialClass={session.kelas}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onStartAdventure={handleStartAdventure}
            onOpenTeacherDashboard={() => handleNavigate('TEACHER_DASHBOARD')}
          />
        )}

        {view === 'READING' && (
          <ReadingModule
            studentName={session.namaSiswa}
            studentClass={session.kelas}
            initialCompletedIds={completedReadingIds}
            onReadingProgressChange={handleReadingProgress}
            onFinishReading={handleFinishReading}
          />
        )}

        {view === 'RACE' && (
          <RaceArena
            namaSiswa={session.namaSiswa}
            kelas={session.kelas}
            selectedRunnerId={session.selectedRunnerId}
            onSelectRunner={(runnerId) =>
              setSession((prev) => ({ ...prev, selectedRunnerId: runnerId }))
            }
            onFinishRace={handleFinishRace}
          />
        )}

        {view === 'FINISH' && lastResult && (
          <FinishPage
            result={lastResult}
            selectedRunnerId={session.selectedRunnerId}
            webAppUrl={teacherConfig.webAppUrl}
            onReplay={() => setView('RACE')}
            onBackToMenu={() => setView('INTRO')}
            onOpenSettings={() => setView('SETTINGS_GUIDE')}
          />
        )}

        {view === 'TEACHER_DASHBOARD' && (
          <TeacherDashboard
            webAppUrl={teacherConfig.webAppUrl}
            expectedPin={teacherConfig.teacherPin}
            onOpenSettings={() => setView('SETTINGS_GUIDE')}
          />
        )}

        {view === 'SETTINGS_GUIDE' && (
          <SettingsGuidePage config={teacherConfig} onSaveConfig={handleSaveConfig} />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 px-4 sm:px-6 no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            {SCHOOL_IDENTITY.gameTitle} · {SCHOOL_IDENTITY.schoolName} · {SCHOOL_IDENTITY.teacherName}
          </p>
          <p>
            IPAS Kelas {SCHOOL_IDENTITY.grade} · Fase {SCHOOL_IDENTITY.phase} · Tahun Pelajaran {SCHOOL_IDENTITY.academicYear}
          </p>
        </div>
      </footer>
    </div>
  );
}
