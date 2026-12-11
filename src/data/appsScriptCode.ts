export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * GOOGLE APPS SCRIPT - LARI CERDAS PETUALANGAN IPAS
 * SDN 02 Sungai Kunyit - Guru: Emi Surahmi, S.Pd.SD
 *
 * Petunjuk:
 * 1. Tempel kode ini di Extensions -> Apps Script pada Google Sheets.
 * 2. Klik Deploy -> New deployment -> Web app.
 * 3. Execute as: Me | Who has access: Anyone.
 * 4. Salin URL Web App ke halaman Pengaturan Game.
 */

var SHEET_NAME = 'Nilai_IPAS_Kelas5';

var HEADERS = [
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
  'Waktu Pengerjaan'
];

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#e11d48');
    headerRange.setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getOrCreateSheet_();
    var raw = e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    // Cegah pengiriman ganda berdasarkan submissionId jika dikirim
    var props = PropertiesService.getScriptProperties();
    if (data.submissionId) {
      var seenKey = 'sub_' + data.submissionId;
      if (props.getProperty(seenKey)) {
        return ContentService
          .createTextOutput(JSON.stringify({ status: 'ok', duplicate: true, message: 'Data sudah tercatat sebelumnya.' }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      props.setProperty(seenKey, '1');
    }

    var nextNumber = Math.max(1, sheet.getLastRow());
    var row = [
      nextNumber,
      data.formattedDate || Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd/MM/yyyy HH:mm:ss'),
      data.namaSekolah || 'SDN 02 Sungai Kunyit',
      data.namaGuru || 'Emi Surahmi, S.Pd.SD',
      data.namaSiswa || '-',
      data.kelas || 'V',
      data.mataPelajaran || 'IPAS',
      data.materi || 'Daratan & Lautan Indonesia serta Ekosistem',
      Number(data.jumlahSoal || 20),
      Number(data.jawabanBenar || 0),
      Number(data.jawabanSalah || 0),
      Number(data.nilaiAkhir || 0),
      data.predikat || '-',
      data.waktuFormatted || '00:00'
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'ok',
        message: 'Nilai berhasil disimpan ke Google Sheets',
        nomor: nextNumber
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: err.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  try {
    var sheet = getOrCreateSheet_();
    var values = sheet.getDataRange().getValues();
    var records = [];

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      if (!row[4]) continue; // Lewati baris kosong tanpa nama siswa
      records.push({
        nomor: Number(row[0] || i),
        tanggalWaktu: String(row[1] || ''),
        namaSekolah: String(row[2] || ''),
        namaGuru: String(row[3] || ''),
        namaSiswa: String(row[4] || ''),
        kelas: String(row[5] || ''),
        mataPelajaran: String(row[6] || ''),
        materi: String(row[7] || ''),
        jumlahSoal: Number(row[8] || 20),
        jawabanBenar: Number(row[9] || 0),
        jawabanSalah: Number(row[10] || 0),
        nilaiAkhir: Number(row[11] || 0),
        predikat: String(row[12] || ''),
        waktuPengerjaan: String(row[13] || '')
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'ok',
        total: records.length,
        records: records
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: err.toString(),
        records: []
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`;
