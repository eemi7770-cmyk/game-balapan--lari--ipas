import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Home,
  Loader2,
  RefreshCw,
  RotateCcw,
  Trophy,
  AlertTriangle,
  X,
} from 'lucide-react';
import { RUNNER_CHARACTERS, VICTORY_IMAGE_URL } from '../data/materials';
import { RaceResult } from '../types';
import { soundManager } from '../utils/audio';
import { saveLocalBackupRecord, submitScoreToGoogleSheets } from '../utils/sheets';
import { ResilientImage } from './EducationalIllustrations';
import { RunnerCharacterSvg } from './RunnerCharacterSvg';

interface FinishPageProps {
  result: RaceResult;
  selectedRunnerId: string;
  webAppUrl: string;
  onReplay: () => void;
  onBackToMenu: () => void;
  onOpenSettings: () => void;
}

type SyncState = 'IDLE' | 'SENDING' | 'SUCCESS' | 'ERROR';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export const FinishPage: React.FC<FinishPageProps> = ({
  result,
  selectedRunnerId,
  webAppUrl,
  onReplay,
  onBackToMenu,
  onOpenSettings,
}) => {
  const [syncState, setSyncState] = useState<SyncState>('IDLE');
  const [syncMessage, setSyncMessage] = useState('');
  const [showReview, setShowReview] = useState(false);
  const submittedIdsRef = useRef<Set<string>>(new Set());

  const runner = useMemo(
    () => RUNNER_CHARACTERS.find((r) => r.id === selectedRunnerId) || RUNNER_CHARACTERS[0],
    [selectedRunnerId]
  );

  const sendToSheets = async () => {
    if (submittedIdsRef.current.has(result.submissionId)) {
      return;
    }
    setSyncState('SENDING');
    setSyncMessage('Mengirim nilai ke Google Sheets...');

    const res = await submitScoreToGoogleSheets(webAppUrl, result);
    if (res.success) {
      submittedIdsRef.current.add(result.submissionId);
      setSyncState('SUCCESS');
      setSyncMessage('BERHASIL DIKIRIM ke Google Sheets!');
    } else {
      setSyncState('ERROR');
      setSyncMessage(res.message);
    }
  };

  useEffect(() => {
    saveLocalBackupRecord(result);
    soundManager.speak(
      `Selamat ${result.namaSiswa}! Kamu telah menyelesaikan petualangan IPAS dengan nilai ${result.nilaiAkhir}, predikat ${result.predikat}.`,
      undefined,
      0.96
    );
    sendToSheets();

    return () => {
      soundManager.stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.submissionId]);

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        left: `${(i * 4.2) % 98}%`,
        delay: `${(i % 6) * 0.25}s`,
        color: ['#e11d48', '#f59e0b', '#10b981', '#0284c7', '#8b5cf6'][i % 5],
      })),
    []
  );

  return (
    <div className="space-y-8 relative">
      {/* Victory Hero Card with Confetti */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-white to-sky-50 border border-amber-200 p-6 sm:p-10 shadow-sm">
        {/* Confetti Particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {confettiPieces.map((c) => (
            <span
              key={c.id}
              className="absolute top-0 w-2.5 h-3.5 rounded-xs"
              style={{
                left: c.left,
                backgroundColor: c.color,
                animation: `confettiFall 3.8s linear ${c.delay} infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Trophy + Runner Celebrating */}
          <div className="lg:col-span-5 flex flex-col items-center text-center gap-4">
            <div className="w-full max-w-sm rounded-2xl overflow-hidden border-2 border-amber-200 shadow-sm bg-white aspect-[4/3]">
              <ResilientImage
                src={VICTORY_IMAGE_URL}
                alt="Piala Kemenangan Garis Finis Lari Cerdas IPAS"
                className="w-full h-full object-cover"
                fallbackTitle="Piala Kemenangan"
              />
            </div>

            <div className="flex items-center gap-4 bg-white/95 px-5 py-3 rounded-2xl border border-amber-200">
              <RunnerCharacterSvg character={runner} motion="celebrate" size={86} />
              <div className="text-left">
                <p className="text-xs font-semibold text-amber-700">Juara Petualangan IPAS</p>
                <p className="font-display text-lg font-bold text-slate-900">{result.namaSiswa}</p>
                <p className="text-xs text-slate-600">
                  Kelas {result.kelas} · {result.namaSekolah}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Congratulations, Score Breakdown & Sync Status */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-amber-700 font-semibold text-sm mb-2">
                <Trophy className="w-5 h-5" />
                <span>GARIS FINIS TERCAPAI</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight text-balance">
                SELAMAT! KAMU TELAH MENYELESAIKAN PETUALANGAN IPAS!
              </h1>
              <p className="mt-2 text-base text-slate-700 font-medium">
                &ldquo;Teruslah belajar dan menjadi anak Indonesia yang cerdas serta peduli lingkungan!&rdquo;
              </p>
              <p className="mt-2 text-xs sm:text-sm text-slate-500">
                {result.namaSekolah} · Guru: {result.namaGuru}
              </p>
            </div>

            {/* Automatic Score Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Nilai Akhir</p>
                <p className="font-mono text-3xl font-extrabold text-rose-600 tabular-nums mt-1">
                  {result.nilaiAkhir}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Predikat</p>
                <p className="font-display text-base sm:text-lg font-bold text-emerald-700 mt-1.5 leading-tight">
                  {result.predikat}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Benar / Salah</p>
                <p className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-1.5">
                  <span className="text-emerald-600">{result.jawabanBenar}</span> /{' '}
                  <span className="text-rose-600">{result.jawabanSalah}</span>
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Lama Permainan</p>
                <p className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-1.5">
                  {result.waktuFormatted}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-700">
              <span>
                Jumlah Soal: <strong className="tabular-nums">{result.jumlahSoal}</strong>
              </span>
              <span>
                Persentase Keberhasilan: <strong className="tabular-nums">{result.persentase}%</strong>
              </span>
              <span>
                Total Poin Lari: <strong className="tabular-nums">{result.jawabanBenar * 10}</strong>
              </span>
            </div>

            {/* Google Sheets Automatic Submission Status */}
            <div
              className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                syncState === 'SUCCESS'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : syncState === 'ERROR'
                    ? 'bg-rose-50 border-rose-200 text-rose-950'
                    : 'bg-sky-50 border-sky-200 text-sky-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {syncState === 'SENDING' && <Loader2 className="w-5 h-5 animate-spin shrink-0 mt-0.5" />}
                {syncState === 'SUCCESS' && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
                {syncState === 'ERROR' && <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
                <div>
                  <p className="font-bold text-sm">
                    {syncState === 'SUCCESS'
                      ? 'BERHASIL DIKIRIM'
                      : syncState === 'ERROR'
                        ? 'GAGAL MENGIRIM KE GOOGLE SHEETS'
                        : 'MENGIRIM NILAI OTOMATIS...'}
                  </p>
                  <p className="text-xs mt-0.5">{syncMessage}</p>
                </div>
              </div>

              {syncState === 'ERROR' && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={sendToSheets}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>COBA KIRIM ULANG</span>
                  </button>
                  {!webAppUrl && (
                    <button
                      type="button"
                      onClick={onOpenSettings}
                      className="px-3 py-2 rounded-xl bg-white border border-rose-300 text-rose-800 text-xs font-semibold hover:bg-rose-50 cursor-pointer whitespace-nowrap"
                    >
                      Atur URL Guru
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowReview(true)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-4 h-4" />
                <span>LIHAT PEMBAHASAN</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.stopSpeech();
                  onReplay();
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-display font-bold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>ULANGI PERMAINAN</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.stopSpeech();
                  onBackToMenu();
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-display font-bold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
              >
                <Home className="w-4 h-4" />
                <span>KEMBALI KE MENU</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Review Modal / Section for All 20 Questions */}
      {showReview && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Pembahasan Lengkap 20 Soal IPAS
              </h2>
              <p className="text-sm text-slate-500">
                Pelajari kembali jawaban dan pembahasan dari lomba yang baru selesai.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReview(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <X className="w-4 h-4" />
              <span>Tutup</span>
            </button>
          </div>

          <div className="space-y-4">
            {result.logs.map((item, idx) => (
              <div
                key={item.question.id}
                className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${
                  item.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/40'
                    : 'border-rose-200 bg-rose-50/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-slate-600">
                    Soal {idx + 1} · {item.question.categoryLabel}
                  </span>
                  <span className={item.isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                    {item.isCorrect ? '✓ Jawaban Benar (+10)' : '✕ Jawaban Salah (+0)'}
                  </span>
                </div>
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  {item.question.question}
                </p>
                <div className="text-xs sm:text-sm space-y-1 text-slate-700">
                  <p>
                    Jawabanmu:{' '}
                    <strong>
                      {OPTION_LABELS[item.selectedIndex]}. {item.question.options[item.selectedIndex]}
                    </strong>
                  </p>
                  {!item.isCorrect && (
                    <p className="text-emerald-800">
                      Kunci Jawaban:{' '}
                      <strong>
                        {OPTION_LABELS[item.question.correctIndex]}.{' '}
                        {item.question.options[item.question.correctIndex]}
                      </strong>
                    </p>
                  )}
                  <p className="text-slate-600 pt-1">
                    <strong>Pembahasan:</strong> {item.question.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
