import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Square,
  Volume2,
  BookOpen,
} from 'lucide-react';
import { READING_SECTIONS } from '../data/materials';
import { soundManager } from '../utils/audio';
import { EducationalSvgScene, ResilientImage } from './EducationalIllustrations';

interface ReadingModuleProps {
  studentName: string;
  studentClass: string;
  initialCompletedIds?: string[];
  onReadingProgressChange?: (completedIds: string[]) => void;
  onFinishReading: () => void;
}

export const ReadingModule: React.FC<ReadingModuleProps> = ({
  studentName,
  studentClass,
  initialCompletedIds = [],
  onReadingProgressChange,
  onFinishReading,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    const firstId = READING_SECTIONS[0].id;
    return initialCompletedIds.includes(firstId)
      ? initialCompletedIds
      : [...initialCompletedIds, firstId];
  });
  const [isSpeaking, setIsSpeaking] = useState(false);

  const section = READING_SECTIONS[currentIndex];
  const totalSections = READING_SECTIONS.length;

  useEffect(() => {
    onReadingProgressChange?.(completedIds);
  }, [completedIds, onReadingProgressChange]);

  useEffect(() => {
    return () => {
      soundManager.stopSpeech();
    };
  }, []);

  const markVisited = (idx: number) => {
    const id = READING_SECTIONS[idx].id;
    setCompletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const goToIndex = (idx: number) => {
    soundManager.stopSpeech();
    setIsSpeaking(false);
    const bounded = Math.max(0, Math.min(totalSections - 1, idx));
    setCurrentIndex(bounded);
    markVisited(bounded);
  };

  const handleListen = () => {
    if (isSpeaking) {
      soundManager.stopSpeech();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    soundManager.speak(section.narrationText, () => {
      setIsSpeaking(false);
    });
  };

  const handleRepeatVoice = () => {
    soundManager.stopSpeech();
    setIsSpeaking(true);
    soundManager.speak(section.narrationText, () => {
      setIsSpeaking(false);
    });
  };

  const handleNext = () => {
    if (currentIndex < totalSections - 1) {
      goToIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      goToIndex(currentIndex - 1);
    }
  };

  const handleMarkAlreadyRead = () => {
    soundManager.stopSpeech();
    setIsSpeaking(false);
    markVisited(currentIndex);

    // If still in Bab 1 and haven't read Bab 2 yet, guide to Bab 2 first
    const bab2StartIndex = READING_SECTIONS.findIndex((s) => s.chapter === 2);
    const hasVisitedBab2 = READING_SECTIONS.some(
      (s) => s.chapter === 2 && completedIds.includes(s.id)
    );

    if (section.chapter === 1 && !hasVisitedBab2 && bab2StartIndex >= 0) {
      soundManager.playCorrect();
      goToIndex(bab2StartIndex);
      return;
    }

    if (currentIndex < totalSections - 1 && completedIds.length < totalSections) {
      // Advance to the next unread section or next section
      const nextUnread = READING_SECTIONS.findIndex((s) => !completedIds.includes(s.id));
      if (nextUnread !== -1) {
        soundManager.playCorrect();
        goToIndex(nextUnread);
        return;
      }
    }

    // All chapters reviewed -> enter Race Arena!
    soundManager.playCorrect();
    onFinishReading();
  };

  const bab1Count = READING_SECTIONS.filter((s) => s.chapter === 1).length;
  const bab1Visited = READING_SECTIONS.filter(
    (s) => s.chapter === 1 && completedIds.includes(s.id)
  ).length;
  const bab2Count = READING_SECTIONS.filter((s) => s.chapter === 2).length;
  const bab2Visited = READING_SECTIONS.filter(
    (s) => s.chapter === 2 && completedIds.includes(s.id)
  ).length;

  const isAllBabVisited = completedIds.length >= totalSections;

  return (
    <div className="space-y-6">
      {/* Header Progress Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            Tahap Belajar Wajib Sebelum Balapan · {studentName} ({studentClass})
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {section.chapterTitle}
          </h1>
          <p className="text-sm text-slate-500 mt-1 tabular-nums">
            Submateri {currentIndex + 1} dari {totalSections} · Bab 1 ({bab1Visited}/{bab1Count}) · Bab 2 ({bab2Visited}/{bab2Count})
          </p>
        </div>

        {/* Chapter Quick Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => goToIndex(0)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              section.chapter === 1
                ? 'bg-sky-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Bab 1: Daratan &amp; Lautan
          </button>
          <button
            type="button"
            onClick={() => goToIndex(READING_SECTIONS.findIndex((s) => s.chapter === 2))}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              section.chapter === 2
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Bab 2: Ekosistem
          </button>
        </div>
      </div>

      {/* Sub-material Step Navigation Strip */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {READING_SECTIONS.map((item, idx) => {
            const isActive = idx === currentIndex;
            const isDone = completedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToIndex(idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-sm'
                    : isDone
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>
                  Bab {item.chapter}.{item.code}
                </span>
                {isDone && !isActive && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Material Content Stage */}
      <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Text & Narration Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-sky-600 text-white font-display font-bold flex items-center justify-center text-base">
                  {section.code}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {section.title}
                </h2>
              </div>

              {/* Audio Narator Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleListen}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isSpeaking
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-sky-600 hover:bg-sky-700 text-white'
                  }`}
                >
                  {isSpeaking ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isSpeaking ? 'HENTIKAN SUARA' : 'DENGARKAN MATERI'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleRepeatVoice}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>ULANGI SUARA</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 text-slate-700 text-base leading-relaxed">
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    p.startsWith('Rangkuman')
                      ? 'bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-950 font-medium'
                      : ''
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            {section.items && section.items.length > 0 && (
              <div className="space-y-3 pt-2">
                {section.bulletTitle && (
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {section.bulletTitle}
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {section.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-3.5"
                    >
                      <p className="font-semibold text-slate-900 text-sm">{item.title}</p>
                      <p className="text-slate-600 text-xs sm:text-sm mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {section.extraItems && section.extraItems.length > 0 && (
              <div className="space-y-3 pt-2">
                {section.extraListTitle && (
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {section.extraListTitle}
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {section.extraItems.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-sky-50/70 border border-sky-200 p-3.5"
                    >
                      <p className="font-semibold text-sky-950 text-sm">{item.title}</p>
                      <p className="text-sky-800 text-xs sm:text-sm mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Visual Column: 3D Cartoon Image + Educational Diagram */}
          <div className="lg:col-span-5 space-y-4">
            {section.imageUrl && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                <ResilientImage
                  src={section.imageUrl}
                  alt={`Ilustrasi ${section.title}`}
                  className="w-full h-full object-cover"
                  fallbackTitle={section.title}
                />
              </div>
            )}
            {section.svgSceneId && section.svgSceneId !== 'archipelago' && section.svgSceneId !== 'landforms' && section.svgSceneId !== 'ecosystem' && section.svgSceneId !== 'foodchain' && (
              <EducationalSvgScene sceneId={section.svgSceneId} />
            )}
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-sky-900 leading-relaxed">
                Bacalah setiap bagian Bab 1 dan Bab 2 dengan cermat agar kamu dapat menjawab seluruh 20 soal balapan lari dengan cepat dan tepat.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Controls */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>MATERI SEBELUMNYA</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === totalSections - 1}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>MATERI SELANJUTNYA</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleMarkAlreadyRead}
            className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-sm sm:text-base transition-all cursor-pointer whitespace-nowrap ${
              isAllBabVisited || currentIndex === totalSections - 1
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                : 'bg-amber-500 hover:bg-amber-600 text-white'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>
              {isAllBabVisited || currentIndex === totalSections - 1
                ? 'SAYA SUDAH MEMBACA — MASUK ARENA BALAPAN!'
                : 'SAYA SUDAH MEMBACA'}
            </span>
          </button>
        </div>
      </article>
    </div>
  );
};
