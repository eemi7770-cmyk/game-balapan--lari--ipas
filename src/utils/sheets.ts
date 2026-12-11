import { RaceResult, SheetRecord, TeacherConfig } from '../types';

const CONFIG_STORAGE_KEY = 'lari_cerdas_ipas_teacher_config_v1';
const LOCAL_HISTORY_KEY = 'lari_cerdas_ipas_local_history_v1';

export const DEFAULT_TEACHER_PIN = '2026';
export const DEFAULT_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbyvrK1f2gu-hyu28guMME7xJr_KfEJIIz9hwKpID3DzkymsEeWIdtX23SpDqRiyQS2l/exec';

export function getPredikat(nilai: number): string {
  if (nilai >= 90) return 'Sangat Baik';
  if (nilai >= 80) return 'Baik';
  if (nilai >= 70) return 'Cukup';
  return 'Perlu Bimbingan';
}

export function formatDuration(seconds: number): string {
  const safeSec = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatTanggalIndonesia(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

export function loadTeacherConfig(): TeacherConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const storedUrl = typeof parsed.webAppUrl === 'string' ? parsed.webAppUrl.trim() : '';
      return {
        webAppUrl: storedUrl || DEFAULT_WEB_APP_URL,
        teacherPin:
          typeof parsed.teacherPin === 'string' && parsed.teacherPin.trim().length >= 4
            ? parsed.teacherPin.trim()
            : DEFAULT_TEACHER_PIN,
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    webAppUrl: DEFAULT_WEB_APP_URL,
    teacherPin: DEFAULT_TEACHER_PIN,
  };
}

export function saveTeacherConfig(config: TeacherConfig): void {
  try {
    localStorage.setItem(
      CONFIG_STORAGE_KEY,
      JSON.stringify({
        webAppUrl: config.webAppUrl.trim() || DEFAULT_WEB_APP_URL,
        teacherPin: config.teacherPin.trim() || DEFAULT_TEACHER_PIN,
      })
    );
  } catch {
    // ignore
  }
}

export function saveLocalBackupRecord(result: RaceResult): void {
  try {
    const existing = loadLocalBackupRecords();
    const alreadyExists = existing.some((r) => r.submissionId === result.submissionId);
    if (alreadyExists) return;
    const next: (SheetRecord & { submissionId?: string })[] = [
      {
        submissionId: result.submissionId,
        nomor: existing.length + 1,
        tanggalWaktu: result.formattedDate,
        namaSekolah: result.namaSekolah,
        namaGuru: result.namaGuru,
        namaSiswa: result.namaSiswa,
        kelas: result.kelas,
        mataPelajaran: result.mataPelajaran,
        materi: result.materi,
        jumlahSoal: result.jumlahSoal,
        jawabanBenar: result.jawabanBenar,
        jawabanSalah: result.jawabanSalah,
        nilaiAkhir: result.nilaiAkhir,
        predikat: result.predikat,
        waktuPengerjaan: result.waktuFormatted,
      },
      ...existing,
    ];
    localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function loadLocalBackupRecords(): (SheetRecord & { submissionId?: string })[] {
  try {
    const raw = localStorage.getItem(LOCAL_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitScoreToGoogleSheets(
  webAppUrl: string,
  result: RaceResult
): Promise<{ success: boolean; message: string }> {
  const cleanUrl = webAppUrl.trim();
  if (!cleanUrl) {
    return {
      success: false,
      message: 'URL Web App Google Sheets belum diatur oleh guru.',
    };
  }

  try {
    const payload = {
      submissionId: result.submissionId,
      formattedDate: result.formattedDate,
      namaSekolah: result.namaSekolah,
      namaGuru: result.namaGuru,
      namaSiswa: result.namaSiswa,
      kelas: result.kelas,
      mataPelajaran: result.mataPelajaran,
      materi: result.materi,
      jumlahSoal: result.jumlahSoal,
      jawabanBenar: result.jawabanBenar,
      jawabanSalah: result.jawabanSalah,
      nilaiAkhir: result.nilaiAkhir,
      predikat: result.predikat,
      waktuFormatted: result.waktuFormatted,
    };

    const response = await fetch(cleanUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        success: false,
        message: `Server merespons status ${response.status}`,
      };
    }

    const text = await response.text();
    try {
      const json = JSON.parse(text);
      if (json.status === 'error') {
        return { success: false, message: json.message || 'Terjadi kesalahan di Apps Script.' };
      }
      return {
        success: true,
        message: json.message || 'Nilai berhasil dikirim ke Google Sheets.',
      };
    } catch {
      return {
        success: true,
        message: 'Nilai berhasil dikirim ke Google Sheets.',
      };
    }
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : 'Koneksi gagal saat mengirim ke Google Sheets.',
    };
  }
}

export async function fetchRecordsFromGoogleSheets(
  webAppUrl: string
): Promise<{ success: boolean; records: SheetRecord[]; message?: string }> {
  const cleanUrl = webAppUrl.trim();
  if (!cleanUrl) {
    return {
      success: false,
      records: [],
      message: 'URL Web App Google Sheets belum diatur. Silakan buka Pengaturan & Panduan.',
    };
  }

  try {
    const separator = cleanUrl.includes('?') ? '&' : '?';
    const response = await fetch(`${cleanUrl}${separator}t=${Date.now()}`, {
      method: 'GET',
    });

    if (!response.ok) {
      return {
        success: false,
        records: [],
        message: `Gagal memuat data (HTTP ${response.status}). Pastikan akses Web App disetel ke "Anyone".`,
      };
    }

    const json = await response.json();
    if (json.status === 'error') {
      return {
        success: false,
        records: [],
        message: json.message || 'Apps Script mengembalikan error.',
      };
    }

    const records: SheetRecord[] = Array.isArray(json.records) ? json.records : [];
    return {
      success: true,
      records,
    };
  } catch (err) {
    return {
      success: false,
      records: [],
      message:
        err instanceof Error
          ? `Gagal mengambil data dari Google Sheets: ${err.message}`
          : 'Gagal terhubung ke Google Sheets.',
    };
  }
}

export function exportRecordsToCsv(records: SheetRecord[], filename = 'Laporan_Nilai_IPAS_SDN02_Sungai_Kunyit.csv') {
  const headers = [
    'Nomor',
    'Tanggal dan Waktu',
    'Nama Sekolah',
    'Nama Guru',
    'Nama Siswa',
    'Kelas',
    'Mata Pelajaran',
    'Materi',
    'Jumlah Soal',
    'Jawaban Benar',
    'Jawaban Salah',
    'Nilai Akhir',
    'Predikat',
    'Waktu Pengerjaan',
  ];

  const escapeCsv = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = records.map((r, idx) => [
    r.nomor || idx + 1,
    r.tanggalWaktu,
    r.namaSekolah,
    r.namaGuru,
    r.namaSiswa,
    r.kelas,
    r.mataPelajaran,
    r.materi,
    r.jumlahSoal,
    r.jawabanBenar,
    r.jawabanSalah,
    r.nilaiAkhir,
    r.predikat,
    r.waktuPengerjaan,
  ]);

  const csvContent =
    '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows.map((row) => row.map(escapeCsv).join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
