import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flag,
  Play,
  RotateCcw,
  Square,
  Timer,
  Trophy,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { RUNNER_CHARACTERS, SCHOOL_IDENTITY } from '../data/materials';
import { QUIZ_QUESTIONS, shuffleQuestions } from '../data/questions';
import {
  AnsweredQuestionLog,
  QuizQuestion,
  RaceResult,
  RunnerMotionState,
} from '../types';
import { soundManager } from '../utils/audio';
import { formatDuration, formatTanggalIndonesia, getPredikat } from '../utils/sheets';
import { QuizIllustration } from './EducationalIllustrations';
import { RunnerCharacterSvg } from './RunnerCharacterSvg';

interface RaceArenaProps {
  namaSiswa: string;
  kelas: string;
  selectedRunnerId: string;
  onSelectRunner: (runnerId: string) => void;
  onFinishRace: (result: RaceResult) => void;
}

type ArenaPhase = 'SELECT_CHARACTER' | 'COUNTDOWN' | 'RACING';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export const RaceArena: React.FC<RaceArenaProps> = ({
  namaSiswa,
  kelas,
  selectedRunnerId,
  onSelectRunner,
  onFinishRace,
}) => {
  const [phase, setPhase] = useState<ArenaPhase>('SELECT_CHARACTER');
  const [countdownText, setCountdownText] = useState<string>('3');

  const [questions, setQuestions] = useState<QuizQuestion[]>(() => shuffleQuestions(QUIZ_QUESTIONS));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnsweredCurrent, setHasAnsweredCurrent] = useState(false);

  const [scorePoints, setScorePoints] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [logs, setLogs] = useState<AnsweredQuestionLog[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [runnerMotion, setRunnerMotion] = useState<RunnerMotionState>('run');
  const [playerProgress, setPlayerProgress] = useState(4); // % along track (4 to 92)
  const [botProgresses, setBotProgresses] = useState<number[]>([4, 4, 4]);
  const [isReadingQuestion, setIsReadingQuestion] = useState(false);

  const timerRef = useRef<number | null>(null);
  const footstepRef = useRef<number | null>(null);

  const playerRunner = useMemo(
    () => RUNNER_CHARACTERS.find((r) => r.id === selectedRunnerId) || RUNNER_CHARACTERS[0],
    [selectedRunnerId]
  );

  const opponentRunners = useMemo(
    () => RUNNER_CHARACTERS.filter((r) => r.id !== playerRunner.id),
    [playerRunner.id]
  );

  const currentQuestion = questions[questionIndex];

  // Clean up timers & voice on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (footstepRef.current) window.clearInterval(footstepRef.current);
      soundManager.stopSpeech();
    };
  }, []);

  // Elapsed time timer during RACING
  useEffect(() => {
    if (phase === 'RACING') {
      timerRef.current = window.setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
      footstepRef.current = window.setInterval(() => {
        soundManager.playFootstep();
      }, 550);
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (footstepRef.current) window.clearInterval(footstepRef.current);
    };
  }, [phase]);

  const startCountdownAndRace = () => {
    soundManager.stopSpeech();
    setQuestions(shuffleQuestions(QUIZ_QUESTIONS));
    setQuestionIndex(0);
    setSelectedOption(null);
    setHasAnsweredCurrent(false);
    setScorePoints(0);
    setCorrectCount(0);
    setLogs([]);
    setElapsedSeconds(0);
    setPlayerProgress(4);
    setBotProgresses([4, 4, 4]);
    setRunnerMotion('idle');
    setPhase('COUNTDOWN');

    const steps = [
      { label: '3', speech: 'Tiga', start: false, delay: 0 },
      { label: '2', speech: 'Dua', start: false, delay: 950 },
      { label: '1', speech: 'Satu', start: false, delay: 1900 },
      { label: 'MULAI!', speech: 'Mulai!', start: true, delay: 2850 },
    ];

    steps.forEach((step) => {
      window.setTimeout(() => {
        setCountdownText(step.label);
        soundManager.playCountdownBeep(step.start);
        soundManager.speak(step.speech, undefined, 1.05);
      }, step.delay);
    });

    window.setTimeout(() => {
      setPhase('RACING');
      setRunnerMotion('run');
    }, 3750);
  };

  const speakCurrentQuestion = () => {
    if (!currentQuestion) return;
    if (isReadingQuestion) {
      soundManager.stopSpeech();
      setIsReadingQuestion(false);
      return;
    }
    const text = `Soal nomor ${questionIndex + 1}. ${currentQuestion.question} Pilihan A: ${currentQuestion.options[0]}. Pilihan B: ${currentQuestion.options[1]}. Pilihan C: ${currentQuestion.options[2]}. Pilihan D: ${currentQuestion.options[3]}.`;
    setIsReadingQuestion(true);
    soundManager.speak(text, () => {
      setIsReadingQuestion(false);
    });
  };

  const handleChooseOption = (idx: number) => {
    if (hasAnsweredCurrent || !currentQuestion) return;
    soundManager.stopSpeech();
    setIsReadingQuestion(false);

    setSelectedOption(idx);
    setHasAnsweredCurrent(true);

    const isCorrect = idx === currentQuestion.correctIndex;
    const nextLogs: AnsweredQuestionLog[] = [
      ...logs,
      {
        question: currentQuestion,
        selectedIndex: idx,
        isCorrect,
      },
    ];
    setLogs(nextLogs);

    // Advance track positions
    const progressStep = 88 / questions.length;
    if (isCorrect) {
      setScorePoints((prev) => prev + 10);
      setCorrectCount((prev) => prev + 1);
      setRunnerMotion('sprint');
      setPlayerProgress((prev) => Math.min(93, prev + progressStep * 1.15));
      setBotProgresses((prev) =>
        prev.map((bp, i) => Math.min(86, bp + progressStep * (0.72 + i * 0.08)))
      );
      soundManager.playCorrect();
      soundManager.speak('Benar! Bagus sekali! Pelarimu melesat cepat!', undefined, 1.02);
    } else {
      setRunnerMotion('stumble');
      setPlayerProgress((prev) => Math.min(90, prev + progressStep * 0.65));
      setBotProgresses((prev) =>
        prev.map((bp, i) => Math.min(89, bp + progressStep * (0.85 + i * 0.08)))
      );
      soundManager.playWrong();
      soundManager.speak(
        `Kurang tepat. Jawaban yang benar adalah ${OPTION_LABELS[currentQuestion.correctIndex]}.`,
        undefined,
        0.98
      );
    }

    window.setTimeout(() => {
      setRunnerMotion('run');
    }, 1400);
  };

  const handleNextQuestion = () => {
    soundManager.stopSpeech();
    setIsReadingQuestion(false);

    if (questionIndex < questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setHasAnsweredCurrent(false);
      return;
    }

    // Reached FINISH LINE!
    setPlayerProgress(95);
    setRunnerMotion('celebrate');
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (footstepRef.current) window.clearInterval(footstepRef.current);

    soundManager.playVictory();

    const totalSoal = questions.length;
    const jawabanBenar = correctCount;
    const jawabanSalah = totalSoal - jawabanBenar;
    const nilaiAkhir = Math.round((jawabanBenar / totalSoal) * 100);
    const predikat = getPredikat(nilaiAkhir);
    const now = new Date();

    const result: RaceResult = {
      submissionId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestampIso: now.toISOString(),
      formattedDate: formatTanggalIndonesia(now),
      namaSekolah: SCHOOL_IDENTITY.schoolName,
      namaGuru: SCHOOL_IDENTITY.teacherName,
      namaSiswa,
      kelas,
      mataPelajaran: SCHOOL_IDENTITY.subject,
      materi: SCHOOL_IDENTITY.materialsLabel,
      jumlahSoal: totalSoal,
      jawabanBenar,
      jawabanSalah,
      nilaiAkhir,
      persentase: nilaiAkhir,
      predikat,
      waktuDetik: elapsedSeconds,
      waktuFormatted: formatDuration(elapsedSeconds),
      logs,
    };

    onFinishRace(result);
  };

  if (phase === 'SELECT_CHARACTER') {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-rose-700">
            Persiapan Lomba · {namaSiswa} ({kelas})
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Pilih Karakter Pelarimu!
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Kamu akan berlari menghadapi 20 soal IPAS (Bab 1 &amp; Bab 2). Jawaban benar membuat pelarimu berlari semakin cepat!
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {RUNNER_CHARACTERS.map((runner) => {
            const isSelected = runner.id === selectedRunnerId;
            return (
              <button
                key={runner.id}
                type="button"
                onClick={() => {
                  onSelectRunner(runner.id);
                  soundManager.playTone(587.33, 0.12, 'triangle', 0.14);
                }}
                className={`flex flex-col items-center p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-rose-600 bg-rose-50/70 shadow-sm'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <RunnerCharacterSvg
                  character={runner}
                  motion={isSelected ? 'run' : 'idle'}
                  size={104}
                />
                <span className="mt-2 font-display text-lg font-bold text-slate-900">
                  {runner.name}
                </span>
                <span className="text-xs text-slate-500">{runner.title}</span>
                {isSelected && (
                  <span className="mt-2 text-xs font-bold text-rose-700">
                    ✓ Dipilih
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={startCountdownAndRace}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-display font-bold text-lg shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>MULAI LOMBA LARI!</span>
          </button>
        </div>
      </div>
    );
  }

  const distanceRemainingMeters = Math.max(0, (questions.length - questionIndex - (hasAnsweredCurrent ? 1 : 0)) * 10);
  const progressPercent = Math.round(((questionIndex + (hasAnsweredCurrent ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="space-y-6 relative">
      {/* Countdown Overlay */}
      {phase === 'COUNTDOWN' && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
          <p className="text-sky-200 text-lg font-semibold mb-3">
            Bersiap di Garis Start, {namaSiswa}!
          </p>
          <div className="font-display text-7xl sm:text-9xl font-extrabold text-white tracking-tight">
            {countdownText}
          </div>
          <p className="mt-4 text-slate-200 text-sm">
            Dengarkan aba-aba dan jawab soal dengan tepat!
          </p>
        </div>
      )}

      {/* Scoreboard & Distance HUD */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
        <div>
          <p className="text-xs text-slate-500 font-medium">Pelari</p>
          <p className="font-display font-bold text-slate-900 truncate">
            {namaSiswa} · {kelas}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500 font-medium">Skor Balapan</p>
          <p className="font-mono font-bold text-xl text-rose-600 tabular-nums">
            {scorePoints} <span className="text-xs font-sans text-slate-500 font-normal">poin</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500 font-medium">Soal &amp; Jarak Finis</p>
          <p className="font-mono font-bold text-lg text-slate-900 tabular-nums">
            {questionIndex + 1}/{questions.length}{' '}
            <span className="text-xs font-sans text-emerald-700 font-semibold">
              ({distanceRemainingMeters}m lagi)
            </span>
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <div className="text-right">
            <p className="text-xs text-slate-500 font-medium">Waktu</p>
            <p className="font-mono font-bold text-lg text-slate-900 tabular-nums inline-flex items-center gap-1">
              <Timer className="w-4 h-4 text-sky-600" />
              <span>{formatDuration(elapsedSeconds)}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Multi-Lane Running Track Stage */}
      <section className="rounded-3xl overflow-hidden border border-slate-200 bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-200 shadow-sm">
        {/* Scenic Background: Clouds, Mountains, Spectators, Trees */}
        <div className="relative h-28 sm:h-32 overflow-hidden px-4 pt-3">
          {/* Clouds */}
          <div className="animate-cloud absolute top-3 left-10 w-24 h-8 bg-white/85 rounded-full" />
          <div className="animate-cloud absolute top-5 right-24 w-28 h-9 bg-white/80 rounded-full" style={{ animationDelay: '3s' }} />

          {/* Mountains */}
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-24">
            <polygon points="0,120 140,35 280,120" fill="#10b981" fillOpacity="0.45" />
            <polygon points="210,120 380,22 550,120" fill="#059669" fillOpacity="0.4" />
            <polygon points="520,120 710,30 900,120" fill="#10b981" fillOpacity="0.45" />
            <polygon points="840,120 1030,25 1200,120" fill="#059669" fillOpacity="0.4" />
          </svg>

          {/* Trees & Cheering Spectators Strip */}
          <div className="relative z-10 flex items-end justify-between h-full pb-1">
            <div className="flex items-end gap-4">
              {/* Swaying Trees */}
              <div className="animate-tree flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-emerald-600" />
                <div className="w-2 h-4 bg-amber-800" />
              </div>
              <div className="hidden sm:flex items-center gap-1.5 bg-white/90 px-3 py-1 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700">
                <span>Penonton:</span>
                <span>Ayo semangat {namaSiswa}!</span>
              </div>
            </div>

            {/* Distance Bar */}
            <div className="bg-white/90 px-3 py-1.5 rounded-xl border border-slate-200 flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Flag className="w-3.5 h-3.5 text-rose-600" />
              <span className="tabular-nums">Jarak: {progressPercent}%</span>
            </div>
          </div>
        </div>

        {/* 4 Colorful Athletic Lanes with START & FINISH lines */}
        <div className="relative bg-slate-800 border-t-4 border-emerald-500 px-3 py-2 space-y-1.5">
          {/* START Line */}
          <div className="absolute inset-y-0 left-[6%] w-1.5 bg-white/80 z-0" />
          <div className="absolute top-1 left-[4.5%] text-[10px] font-mono font-bold text-white bg-slate-900/70 px-1 rounded z-10">
            START
          </div>

          {/* FINISH Line (Checkered) */}
          <div
            className="absolute inset-y-0 right-[6%] w-3 z-0 opacity-90"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, #ffffff 0px, #ffffff 8px, #0f172a 8px, #0f172a 16px)',
            }}
          />
          <div className="absolute top-1 right-[4%] text-[10px] font-mono font-bold text-amber-300 bg-slate-900/80 px-1.5 rounded z-10">
            FINISH
          </div>

          {/* Lane 1: Player */}
          <div className="relative h-14 sm:h-16 rounded-xl bg-rose-500/90 border border-white/30 flex items-center overflow-hidden">
            <span className="ml-2 text-[11px] font-bold text-white/90 z-10">
              Kamu ({playerRunner.name})
            </span>
            <div
              className="absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out z-20 flex items-center"
              style={{ left: `calc(${playerProgress}% - 30px)` }}
            >
              <RunnerCharacterSvg character={playerRunner} motion={runnerMotion} size={58} />
              {runnerMotion === 'sprint' && (
                <span className="ml-1 inline-flex items-center gap-0.5 bg-amber-300 text-slate-900 text-[10px] font-bold px-1.5 py-0.5 rounded">
                  <Zap className="w-3 h-3" /> Cepat!
                </span>
              )}
              {runnerMotion === 'stumble' && (
                <span className="ml-1 bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                  Melambat
                </span>
              )}
            </div>
          </div>

          {/* Lanes 2-4: Classmate Runners */}
          {opponentRunners.map((bot, idx) => {
            const laneColors = ['bg-sky-500/85', 'bg-emerald-500/85', 'bg-amber-500/85'];
            return (
              <div
                key={bot.id}
                className={`relative h-11 sm:h-12 rounded-xl ${laneColors[idx % laneColors.length]} border border-white/25 flex items-center overflow-hidden`}
              >
                <span className="ml-2 text-[11px] font-semibold text-white/90 z-10">
                  {bot.name}
                </span>
                <div
                  className="absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out z-20"
                  style={{ left: `calc(${botProgresses[idx] ?? 4}% - 24px)` }}
                >
                  <RunnerCharacterSvg character={bot} motion="run" size={46} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Active Quiz Card */}
      {currentQuestion && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="text-xs sm:text-sm font-semibold text-slate-500">
              <span>{currentQuestion.categoryLabel}</span>
              <span className="mx-2">·</span>
              <span className="text-slate-700">Soal {questionIndex + 1} dari {questions.length}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={speakCurrentQuestion}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  isReadingQuestion
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200'
                }`}
              >
                {isReadingQuestion ? (
                  <Square className="w-4 h-4 fill-current" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
                <span>{isReadingQuestion ? 'Hentikan Suara' : 'Bacakan Soal & Pilihan'}</span>
              </button>

              {isReadingQuestion && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.stopSpeech();
                    setIsReadingQuestion(false);
                    speakCurrentQuestion();
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulangi</span>
                </button>
              )}
            </div>
          </div>

          {currentQuestion.illustrationId && (
            <div className="py-1">
              <QuizIllustration illustrationId={currentQuestion.illustrationId} />
            </div>
          )}

          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          {/* 4 Multiple Choice Buttons A, B, C, D */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQuestion.options.map((optText, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let buttonClass =
                'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-400 text-slate-900';
              if (hasAnsweredCurrent) {
                if (isCorrectOption) {
                  buttonClass = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                } else if (isSelected && !isCorrectOption) {
                  buttonClass = 'bg-rose-50 border-rose-500 text-rose-950';
                } else {
                  buttonClass = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleChooseOption(idx)}
                  className={`flex items-center gap-3.5 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default min-h-[56px] ${buttonClass}`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-bold flex items-center justify-center shrink-0 text-sm ${
                      hasAnsweredCurrent && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : hasAnsweredCurrent && isSelected && !isCorrectOption
                          ? 'bg-rose-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-800'
                    }`}
                  >
                    {OPTION_LABELS[idx]}
                  </span>
                  <span className="font-medium text-sm sm:text-base leading-snug flex-1">
                    {optText}
                  </span>
                  {hasAnsweredCurrent && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Short Explanation Feedback after Answering */}
          {hasAnsweredCurrent && (
            <div
              className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="space-y-1">
                <p className="font-display font-bold text-base flex items-center gap-2">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Benar! (+10 poin) — Pelarimu melesat cepat!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-600" />
                      <span>
                        Kurang tepat (+0 poin) — Kunci: {OPTION_LABELS[currentQuestion.correctIndex]}
                      </span>
                    </>
                  )}
                </p>
                <p className="text-sm leading-relaxed">
                  <strong>Pembahasan:</strong> {currentQuestion.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {questionIndex < questions.length - 1 ? (
                  <>
                    <span>LANJUT LARI</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>CAPAI GARIS FINIS!</span>
                  </>
                )}
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
