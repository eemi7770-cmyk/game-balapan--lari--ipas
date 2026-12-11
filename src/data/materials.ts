import { ReadingSection, RunnerCharacter } from '../types';

export const SCHOOL_IDENTITY = {
  gameTitle: 'LARI CERDAS PETUALANGAN IPAS',
  slogan: 'Baca Materinya, Jawab Soalnya, Jadilah Juara!',
  schoolName: 'SDN 02 Sungai Kunyit',
  teacherName: 'Emi Surahmi, S.Pd.SD',
  subject: 'IPAS',
  grade: 'V (Lima)',
  phase: 'C',
  academicYear: '2026/2027',
  materialsLabel: 'Daratan & Lautan Indonesia serta Ekosistem',
};

export const HERO_IMAGE_URL = '/src/assets/images/hero_arena_indonesia_1796980349444.jpg';
export const VICTORY_IMAGE_URL = '/src/assets/images/victory_trophy_stage_1796980348809.jpg';

export const RUNNER_CHARACTERS: RunnerCharacter[] = [
  {
    id: 'bima',
    name: 'Bima',
    title: 'Pelari Semangat',
    jerseyColor: '#e11d48',
    jerseySecondary: '#ffffff',
    skinTone: '#f1c29b',
    hairColor: '#1e293b',
    accessory: 'headband',
    gender: 'boy',
  },
  {
    id: 'sari',
    name: 'Sari',
    title: 'Pelari Cerdas',
    jerseyColor: '#0284c7',
    jerseySecondary: '#facc15',
    skinTone: '#f6d0b1',
    hairColor: '#27272a',
    accessory: 'ribbon',
    gender: 'girl',
  },
  {
    id: 'rafi',
    name: 'Rafi',
    title: 'Penjelajah Alam',
    jerseyColor: '#059669',
    jerseySecondary: '#fef08a',
    skinTone: '#d9a47e',
    hairColor: '#18181b',
    accessory: 'cap',
    gender: 'boy',
  },
  {
    id: 'putri',
    name: 'Putri',
    title: 'Sahabat Bumi',
    jerseyColor: '#ea580c',
    jerseySecondary: '#ffffff',
    skinTone: '#f3c6a5',
    hairColor: '#3f2e21',
    accessory: 'visor',
    gender: 'girl',
  },
];

export const READING_SECTIONS: ReadingSection[] = [
  // BAB 1
  {
    id: 'bab1-a',
    chapter: 1,
    chapterTitle: 'BAB 1: DARATAN DAN LAUTAN DI INDONESIA',
    code: 'A',
    title: 'Indonesia adalah Negara Kepulauan',
    paragraphs: [
      'Indonesia merupakan negara kepulauan yang memiliki banyak pulau, wilayah daratan, dan lautan.',
      'Indonesia terletak di antara dua benua, yaitu Benua Asia dan Australia, serta dua samudra, yaitu Samudra Hindia dan Samudra Pasifik.',
    ],
    imageUrl: '/src/assets/images/bab1_kepulauan_1796980349268.jpg',
    svgSceneId: 'archipelago',
    narrationText:
      'Bab 1, Daratan dan Lautan di Indonesia. Bagian A, Indonesia adalah Negara Kepulauan. Indonesia merupakan negara kepulauan yang memiliki banyak pulau, wilayah daratan, dan lautan. Indonesia terletak di antara dua benua, yaitu Benua Asia dan Australia, serta dua samudra, yaitu Samudra Hindia dan Samudra Pasifik.',
  },
  {
    id: 'bab1-b',
    chapter: 1,
    chapterTitle: 'BAB 1: DARATAN DAN LAUTAN DI INDONESIA',
    code: 'B',
    title: 'Bentuk-Bentuk Daratan',
    paragraphs: [
      'Daratan adalah bagian permukaan bumi yang tidak tertutup air laut. Wilayah daratan di Indonesia sangat beragam dan indah.',
    ],
    bulletTitle: 'Beberapa bentuk daratan antara lain:',
    items: [
      {
        title: '1. Dataran rendah',
        description: 'Wilayah daratan yang relatif datar dan memiliki ketinggian rendah.',
      },
      {
        title: '2. Dataran tinggi',
        description: 'Wilayah dataran yang berada pada ketinggian lebih tinggi.',
      },
      {
        title: '3. Gunung',
        description: 'Bagian permukaan bumi yang menjulang tinggi.',
      },
      {
        title: '4. Pegunungan',
        description: 'Kumpulan beberapa gunung.',
      },
      {
        title: '5. Lembah',
        description: 'Daerah rendah yang berada di antara bukit atau gunung.',
      },
      {
        title: '6. Pantai',
        description: 'Wilayah pertemuan antara daratan dan laut.',
      },
    ],
    imageUrl: '/src/assets/images/bab1_daratan_perairan_1796980348767.jpg',
    svgSceneId: 'landforms',
    narrationText:
      'Bagian B, Bentuk-Bentuk Daratan. Daratan adalah bagian permukaan bumi yang tidak tertutup air laut. Beberapa bentuk daratan antara lain: 1. Dataran rendah, wilayah daratan yang relatif datar dan memiliki ketinggian rendah. 2. Dataran tinggi, wilayah dataran yang berada pada ketinggian lebih tinggi. 3. Gunung, bagian permukaan bumi yang menjulang tinggi. 4. Pegunungan, kumpulan beberapa gunung. 5. Lembah, daerah rendah yang berada di antara bukit atau gunung. 6. Pantai, wilayah pertemuan antara daratan dan laut.',
  },
  {
    id: 'bab1-c',
    chapter: 1,
    chapterTitle: 'BAB 1: DARATAN DAN LAUTAN DI INDONESIA',
    code: 'C',
    title: 'Bentuk-Bentuk Perairan',
    paragraphs: [
      'Selain daratan, sebagian besar wilayah Indonesia terdiri atas perairan yang kaya akan sumber daya alam.',
    ],
    bulletTitle: 'Bentuk-bentuk perairan di Indonesia:',
    items: [
      {
        title: '1. Laut',
        description: 'Kumpulan air asin yang luas.',
      },
      {
        title: '2. Selat',
        description: 'Perairan sempit yang memisahkan dua pulau.',
      },
      {
        title: '3. Teluk',
        description: 'Bagian laut yang menjorok ke daratan.',
      },
      {
        title: '4. Samudra',
        description: 'Perairan asin yang sangat luas.',
      },
      {
        title: '5. Danau',
        description: 'Genangan air luas yang dikelilingi daratan.',
      },
      {
        title: '6. Sungai',
        description: 'Aliran air yang mengalir dari hulu menuju hilir.',
      },
    ],
    svgSceneId: 'waterbodies',
    narrationText:
      'Bagian C, Bentuk-Bentuk Perairan. 1. Laut, kumpulan air asin yang luas. 2. Selat, perairan sempit yang memisahkan dua pulau. 3. Teluk, bagian laut yang menjorok ke daratan. 4. Samudra, perairan asin yang sangat luas. 5. Danau, genangan air luas yang dikelilingi daratan. 6. Sungai, aliran air yang mengalir dari hulu menuju hilir.',
  },
  {
    id: 'bab1-d',
    chapter: 1,
    chapterTitle: 'BAB 1: DARATAN DAN LAUTAN DI INDONESIA',
    code: 'D',
    title: 'Manfaat Daratan dan Lautan',
    paragraphs: [
      'Wilayah daratan dan lautan memberikan banyak sekali manfaat bagi kehidupan masyarakat Indonesia sehari-hari.',
    ],
    bulletTitle: 'Manfaat Daratan:',
    items: [
      { title: 'Tempat tinggal manusia', description: 'Menjadi lokasi rumah dan permukiman warga.' },
      { title: 'Tempat bercocok tanam', description: 'Lahan subur untuk menanam padi dan sayuran.' },
      { title: 'Tempat perkebunan dan peternakan', description: 'Menghasilkan buah, teh, kelapa sawit, serta ternak.' },
      { title: 'Fasilitas umum', description: 'Tempat pembangunan sekolah, jalan, dan fasilitas umum.' },
    ],
    extraListTitle: 'Manfaat Lautan:',
    extraItems: [
      { title: 'Habitat makhluk laut', description: 'Tempat hidup ikan dan berbagai hewan laut.' },
      { title: 'Mata pencaharian nelayan', description: 'Sumber penghasilan utama masyarakat pesisir.' },
      { title: 'Jalur transportasi laut', description: 'Menghubungkan antarpulau dengan kapal laut.' },
      { title: 'Sumber pangan & hasil laut', description: 'Menghasilkan ikan, rumput laut, dan garam.' },
    ],
    svgSceneId: 'benefits',
    narrationText:
      'Bagian D, Manfaat Daratan dan Lautan. Manfaat daratan antara lain tempat tinggal manusia, tempat bercocok tanam, tempat perkebunan dan peternakan, serta tempat pembangunan sekolah dan fasilitas umum. Manfaat lautan antara lain tempat hidup ikan dan hewan laut, sumber mata pencaharian nelayan, jalur transportasi laut, serta sumber pangan dan hasil laut.',
  },
  {
    id: 'bab1-e',
    chapter: 1,
    chapterTitle: 'BAB 1: DARATAN DAN LAUTAN DI INDONESIA',
    code: 'E',
    title: 'Menjaga Daratan dan Lautan & Rangkuman Bab 1',
    paragraphs: [
      'Daratan dan lautan adalah titipan berharga yang wajib kita jaga kelestariannya bersama-sama.',
      'Rangkuman Bab 1: Indonesia adalah negara kepulauan yang terletak di antara dua benua dan dua samudra. Permukaan bumi terdiri atas beragam bentuk daratan (gunung, dataran rendah, dataran tinggi, lembah, pantai) dan perairan (laut, selat, teluk, samudra, danau, sungai) yang bermanfaat bagi kehidupan sehingga harus dijaga kebersihan dan kelestariannya.',
    ],
    bulletTitle: 'Cara Menjaga Lingkungan Daratan dan Lautan:',
    items: [
      { title: 'Tidak membuang sampah ke sungai dan laut', description: 'Menjaga air tetap bersih dan bebas plastik.' },
      { title: 'Menanam pohon', description: 'Mencegah tanah longsor, banjir, dan menjaga udara sejuk.' },
      { title: 'Tidak merusak terumbu karang', description: 'Menjaga rumah bagi ikan-ikan kecil di laut.' },
      { title: 'Menjaga kebersihan pantai', description: 'Membuang sampah pada tempatnya saat berwisata.' },
      { title: 'Menghemat sumber daya alam', description: 'Menggunakan air dan energi secukupnya.' },
    ],
    svgSceneId: 'conservation',
    narrationText:
      'Bagian E, Menjaga Daratan dan Lautan. Cara menjaga lingkungan adalah tidak membuang sampah ke sungai dan laut, menanam pohon, tidak merusak terumbu karang, menjaga kebersihan pantai, dan menghemat penggunaan sumber daya alam. Rangkuman Bab 1: Indonesia adalah negara kepulauan dengan beragam bentuk daratan dan perairan yang bermanfaat bagi kehidupan dan harus selalu dijaga kelestariannya.',
  },

  // BAB 2
  {
    id: 'bab2-a',
    chapter: 2,
    chapterTitle: 'BAB 2: EKOSISTEM DAN KOMPONENNYA',
    code: 'A',
    title: 'Pengertian Ekosistem',
    paragraphs: [
      'Ekosistem adalah hubungan timbal balik antara makhluk hidup dengan lingkungan tempat tinggalnya.',
      'Di Indonesia terdapat berbagai macam ekosistem darat maupun ekosistem perairan yang kaya kehidupan.',
    ],
    bulletTitle: 'Contoh ekosistem di sekitar kita:',
    items: [
      { title: 'Hutan', description: 'Habitat pepohonan rindang dan beragam satwa liar.' },
      { title: 'Sawah', description: 'Ekosistem buatan tempat tumbuhnya tanaman padi.' },
      { title: 'Sungai', description: 'Ekosistem air tawar yang mengalir.' },
      { title: 'Laut', description: 'Ekosistem air asin dengan ikan dan terumbu karang.' },
      { title: 'Kolam', description: 'Ekosistem perairan kecil tempat hidup ikan dan teratai.' },
      { title: 'Kebun', description: 'Tempat tumbuhnya berbagai tanaman buah, bunga, dan serangga.' },
    ],
    imageUrl: '/src/assets/images/bab2_ekosistem_1796980348178.jpg',
    svgSceneId: 'ecosystem',
    narrationText:
      'Bab 2, Ekosistem dan Komponennya. Bagian A, Pengertian Ekosistem. Ekosistem adalah hubungan timbal balik antara makhluk hidup dengan lingkungan tempat tinggalnya. Contoh ekosistem antara lain hutan, sawah, sungai, laut, kolam, dan kebun.',
  },
  {
    id: 'bab2-b',
    chapter: 2,
    chapterTitle: 'BAB 2: EKOSISTEM DAN KOMPONENNYA',
    code: 'B',
    title: 'Komponen Ekosistem (Biotik & Abiotik)',
    paragraphs: [
      'Setiap ekosistem tersusun atas dua komponen utama yang saling melengkapi, yaitu komponen biotik dan komponen abiotik.',
    ],
    bulletTitle: '1. Komponen Biotik (Semua makhluk hidup):',
    items: [
      { title: 'Manusia', description: 'Makhluk hidup yang berperan menjaga atau memanfaatkan alam.' },
      { title: 'Hewan', description: 'Seperti kelinci, ikan, katak, burung, dan serangga.' },
      { title: 'Tumbuhan', description: 'Seperti rumput, pohon kelapa, padi, dan bunga.' },
      { title: 'Jamur dan Bakteri', description: 'Organisme pengurai sisa makhluk hidup.' },
    ],
    extraListTitle: '2. Komponen Abiotik (Benda tak hidup yang memengaruhi kehidupan):',
    extraItems: [
      { title: 'Air & Tanah', description: 'Sumber minum makhluk hidup dan tempat tumbuh tanaman.' },
      { title: 'Udara & Cahaya matahari', description: 'Dibutuhkan untuk bernapas dan fotosintesis tumbuhan.' },
      { title: 'Suhu & Batu', description: 'Memengaruhi kenyamanan dan tempat berlindung makhluk hidup.' },
    ],
    svgSceneId: 'biotic_abiotic',
    narrationText:
      'Bagian B, Komponen Ekosistem. Ekosistem terdiri atas dua komponen utama. Pertama, komponen biotik adalah semua makhluk hidup dalam ekosistem, contohnya manusia, hewan, tumbuhan, jamur, dan bakteri. Kedua, komponen abiotik adalah benda tidak hidup yang memengaruhi kehidupan makhluk hidup, contohnya air, tanah, udara, cahaya matahari, suhu, dan batu.',
  },
  {
    id: 'bab2-c',
    chapter: 2,
    chapterTitle: 'BAB 2: EKOSISTEM DAN KOMPONENNYA',
    code: 'C',
    title: 'Hubungan Antarkomponen Ekosistem',
    paragraphs: [
      'Di dalam suatu ekosistem, makhluk hidup saling membutuhkan satu sama lain serta bergantung pada komponen abiotik.',
    ],
    bulletTitle: 'Contoh hubungan saling ketergantungan:',
    items: [
      {
        title: 'Tumbuhan dan Komponen Abiotik',
        description: 'Tumbuhan membutuhkan cahaya matahari, air, dan udara untuk membuat makanan.',
      },
      {
        title: 'Kelinci memakan rumput',
        description: 'Hewan herbivora memperoleh energi dari tumbuhan hijau.',
      },
      {
        title: 'Ular memakan tikus',
        description: 'Membantu mengendalikan jumlah tikus agar tidak merusak padi.',
      },
      {
        title: 'Elang memangsa ular',
        description: 'Menjaga keseimbangan populasi hewan di alam.',
      },
    ],
    svgSceneId: 'relationships',
    narrationText:
      'Bagian C, Hubungan Antarkomponen Ekosistem. Makhluk hidup saling membutuhkan. Contohnya tumbuhan membutuhkan cahaya matahari, air, dan udara. Kelinci memakan rumput. Ular dapat memakan tikus. Elang dapat memangsa ular.',
  },
  {
    id: 'bab2-d',
    chapter: 2,
    chapterTitle: 'BAB 2: EKOSISTEM DAN KOMPONENNYA',
    code: 'D',
    title: 'Rantai Makanan',
    paragraphs: [
      'Rantai makanan adalah peristiwa makan dan dimakan antara makhluk hidup dengan urutan tertentu.',
      'Contoh rantai makanan: Rumput → Belalang → Katak → Ular → Elang.',
    ],
    bulletTitle: 'Peran setiap makhluk hidup dalam rantai makanan:',
    items: [
      { title: 'Rumput (Produsen)', description: 'Mampu membuat makanan sendiri melalui fotosintesis.' },
      { title: 'Belalang (Konsumen Tingkat I)', description: 'Pemakan tumbuhan secara langsung.' },
      { title: 'Katak (Konsumen Tingkat II)', description: 'Hewan yang memakan belalang.' },
      { title: 'Ular (Konsumen Tingkat III)', description: 'Hewan yang memangsa katak.' },
      { title: 'Elang (Konsumen Puncak)', description: 'Konsumen tingkat lebih tinggi yang memangsa ular.' },
      { title: 'Pengurai (Jamur & Bakteri)', description: 'Membantu menguraikan sisa makhluk hidup menjadi zat hara bagi tanah.' },
    ],
    imageUrl: '/src/assets/images/bab2_rantai_makanan_1796980349521.jpg',
    svgSceneId: 'foodchain',
    narrationText:
      'Bagian D, Rantai Makanan. Rantai makanan adalah peristiwa makan dan dimakan antara makhluk hidup. Contohnya: Rumput dimakan belalang, belalang dimakan katak, katak dimakan ular, dan ular dimakan elang. Rumput berperan sebagai produsen, belalang sebagai konsumen tingkat satu, katak sebagai konsumen tingkat dua, ular sebagai konsumen tingkat tiga, elang sebagai konsumen tingkat lebih tinggi, dan pengurai membantu menguraikan sisa makhluk hidup.',
  },
  {
    id: 'bab2-e',
    chapter: 2,
    chapterTitle: 'BAB 2: EKOSISTEM DAN KOMPONENNYA',
    code: 'E',
    title: 'Keseimbangan Ekosistem & Rangkuman Bab 2',
    paragraphs: [
      'Ekosistem harus dijaga agar tetap seimbang. Jika salah satu komponen terganggu atau punah, komponen lain juga ikut terkena dampaknya.',
      'Rangkuman Bab 2: Ekosistem adalah interaksi antara komponen biotik (makhluk hidup) dan abiotik (benda tak hidup). Peristiwa makan dan dimakan membentuk rantai makanan yang harus dijaga keseimbangannya dengan cara melestarikan hutan, sungai, serta satwa.',
    ],
    bulletTitle: 'Contoh perilaku menjaga keseimbangan ekosistem:',
    items: [
      { title: 'Tidak menebang pohon sembarangan', description: 'Melindungi tempat tinggal burung dan hewan hutan.' },
      { title: 'Tidak berburu hewan secara liar', description: 'Mencegah hewan langka punah dan rantai makanan putus.' },
      { title: 'Tidak membuang sampah sembarangan', description: 'Menjaga tanah dan air tetap sehat bagi makhluk hidup.' },
      { title: 'Menanam dan merawat tumbuhan', description: 'Menambah produsen dan memperindah lingkungan sekolah.' },
      { title: 'Menjaga kebersihan sungai', description: 'Melindungi ikan, katak, dan hewan air lainnya.' },
    ],
    svgSceneId: 'balance',
    narrationText:
      'Bagian E, Keseimbangan Ekosistem. Ekosistem harus dijaga agar tetap seimbang. Contoh perilaku menjaga ekosistem adalah tidak menebang pohon sembarangan, tidak berburu hewan secara liar, tidak membuang sampah sembarangan, menanam dan merawat tumbuhan, serta menjaga kebersihan sungai. Rangkuman Bab 2: Ekosistem merupakan hubungan timbal balik antara komponen biotik dan abiotik yang membentuk rantai makanan seimbang dan harus selalu kita jaga.',
  },
];
