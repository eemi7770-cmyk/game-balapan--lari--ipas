export type AppView = 'INTRO' | 'READING' | 'RACE' | 'FINISH' | 'TEACHER_DASHBOARD' | 'SETTINGS_GUIDE';

export type RunnerMotionState = 'idle' | 'run' | 'sprint' | 'stumble' | 'celebrate';

export interface RunnerCharacter {
  id: string;
  name: string;
  title: string;
  jerseyColor: string;
  jerseySecondary: string;
  skinTone: string;
  hairColor: string;
  accessory: 'headband' | 'cap' | 'ribbon' | 'visor';
  gender: 'boy' | 'girl';
}

export interface StudentSession {
  namaSiswa: string;
  kelas: string;
  selectedRunnerId: string;
  bab1Read: boolean;
  bab2Read: boolean;
}

export interface MaterialItem {
  title: string;
  description: string;
}

export interface ReadingSection {
  id: string;
  chapter: 1 | 2;
  chapterTitle: string;
  code: string;
  title: string;
  paragraphs: string[];
  bulletTitle?: string;
  items?: MaterialItem[];
  extraListTitle?: string;
  extraItems?: MaterialItem[];
  imageUrl?: string;
  svgSceneId?:
    | 'archipelago'
    | 'landforms'
    | 'waterbodies'
    | 'benefits'
    | 'conservation'
    | 'ecosystem'
    | 'biotic_abiotic'
    | 'relationships'
    | 'foodchain'
    | 'balance';
  narrationText: string;
}

export interface QuizQuestion {
  id: number;
  chapter: 1 | 2;
  categoryLabel: string;
  type: 'pengetahuan' | 'pemahaman' | 'cerita' | 'ilustrasi';
  question: string;
  illustrationId?: 'pantai_selat' | 'dataran_tinggi' | 'rantai_makanan_sawah' | 'komponen_kolam' | 'menjaga_laut';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface AnsweredQuestionLog {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface RaceResult {
  submissionId: string;
  timestampIso: string;
  formattedDate: string;
  namaSekolah: string;
  namaGuru: string;
  namaSiswa: string;
  kelas: string;
  mataPelajaran: string;
  materi: string;
  jumlahSoal: number;
  jawabanBenar: number;
  jawabanSalah: number;
  nilaiAkhir: number;
  persentase: number;
  predikat: string;
  waktuDetik: number;
  waktuFormatted: string;
  logs: AnsweredQuestionLog[];
}

export interface SheetRecord {
  nomor: number;
  tanggalWaktu: string;
  namaSekolah: string;
  namaGuru: string;
  namaSiswa: string;
  kelas: string;
  mataPelajaran: string;
  materi: string;
  jumlahSoal: number;
  jawabanBenar: number;
  jawabanSalah: number;
  nilaiAkhir: number;
  predikat: string;
  waktuPengerjaan: string;
}

export interface TeacherConfig {
  webAppUrl: string;
  teacherPin: string;
}
