import React, { useState } from 'react';
import { Mountain, Trees, Waves } from 'lucide-react';
import { ReadingSection, QuizQuestion } from '../types';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Ilustrasi Edukasi IPAS',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="w-full h-full min-h-[200px] bg-gradient-to-br from-sky-100 via-emerald-50 to-amber-50 flex flex-col items-center justify-center p-6 text-center rounded-xl border border-slate-200">
        <div className="flex items-center gap-3 text-sky-600 mb-3">
          <Mountain className="w-8 h-8" />
          <Trees className="w-8 h-8 text-emerald-600" />
          <Waves className="w-8 h-8 text-blue-600" />
        </div>
        <p className="text-sm font-semibold text-slate-700">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const EducationalSvgScene: React.FC<{
  sceneId: NonNullable<ReadingSection['svgSceneId']>;
}> = ({ sceneId }) => {
  switch (sceneId) {
    case 'waterbodies':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto rounded-2xl border border-slate-200 bg-sky-50" aria-label="Ilustrasi Bentuk-Bentuk Perairan">
          <rect width="640" height="320" fill="#e0f2fe" />
          {/* Sky & Sun */}
          <circle cx="565" cy="52" r="28" fill="#fde047" />
          {/* Two Islands separated by Strait (Selat) */}
          <path d="M20 220 Q90 95 190 190 Q220 225 220 250 L20 250 Z" fill="#4ade80" />
          <path d="M300 230 Q360 120 450 175 Q520 215 610 210 L610 265 L300 265 Z" fill="#22c55e" />
          {/* Lake (Danau) inside right island */}
          <ellipse cx="445" cy="212" rx="45" ry="18" fill="#0284c7" stroke="#bae6fd" strokeWidth="3" />
          {/* River (Sungai) */}
          <path d="M110 155 Q135 185 115 215 T140 255" stroke="#0ea5e9" strokeWidth="10" fill="none" strokeLinecap="round" />
          {/* Ocean & Bay (Teluk) */}
          <path d="M0 245 Q260 225 640 245 L640 320 L0 320 Z" fill="#0369a1" />
          <path d="M210 245 Q260 195 310 245 Z" fill="#0284c7" />
          {/* Labels */}
          <g fontSize="13" fontWeight="700" fontFamily="Outfit, sans-serif" textAnchor="middle">
            <rect x="215" y="165" width="90" height="24" rx="6" fill="#ffffff" fillOpacity="0.92" />
            <text x="260" y="182" fill="#0f172a">Selat (Sempit)</text>
            <rect x="405" y="172" width="80" height="24" rx="6" fill="#ffffff" fillOpacity="0.92" />
            <text x="445" y="189" fill="#0f172a">Danau</text>
            <rect x="65" y="198" width="76" height="24" rx="6" fill="#ffffff" fillOpacity="0.92" />
            <text x="103" y="215" fill="#0f172a">Sungai</text>
            <rect x="490" y="268" width="120" height="26" rx="6" fill="#ffffff" fillOpacity="0.92" />
            <text x="550" y="286" fill="#0369a1">Laut &amp; Samudra</text>
          </g>
        </svg>
      );

    case 'benefits':
      return (
        <svg viewBox="0 0 640 300" className="w-full h-auto rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-100 to-emerald-50" aria-label="Manfaat Daratan dan Lautan">
          {/* Left: Land benefits */}
          <rect x="16" y="16" width="296" height="268" rx="16" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="2" />
          <text x="164" y="46" textAnchor="middle" fontSize="16" fontWeight="700" fill="#065f46" fontFamily="Outfit, sans-serif">Manfaat Daratan</text>
          {/* House & School */}
          <rect x="48" y="110" width="74" height="58" rx="6" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <polygon points="40,112 85,78 130,112" fill="#e11d48" />
          <rect x="74" y="135" width="22" height="33" fill="#92400e" />
          {/* Rice field */}
          <rect x="150" y="122" width="136" height="46" rx="8" fill="#4ade80" />
          <path d="M165 135 Q185 118 205 135 M215 135 Q235 118 255 135" stroke="#15803d" strokeWidth="3" fill="none" />
          <text x="164" y="205" textAnchor="middle" fontSize="13" fontWeight="600" fill="#065f46">Rumah · Sekolah · Sawah · Kebun</text>
          <text x="164" y="228" textAnchor="middle" fontSize="12" fill="#047857">Tempat tinggal &amp; bercocok tanam</text>

          {/* Right: Ocean benefits */}
          <rect x="328" y="16" width="296" height="268" rx="16" fill="#eff6ff" stroke="#bae6fd" strokeWidth="2" />
          <text x="476" y="46" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0369a1" fontFamily="Outfit, sans-serif">Manfaat Lautan</text>
          {/* Boat & Waves */}
          <path d="M348 165 Q410 150 475 165 T604 165 L604 200 L348 200 Z" fill="#0284c7" />
          <polygon points="435,152 505,152 490,168 450,168" fill="#ea580c" />
          <line x1="470" y1="152" x2="470" y2="104" stroke="#475569" strokeWidth="3" />
          <polygon points="472,106 510,136 472,136" fill="#ffffff" stroke="#e2e8f0" />
          {/* Cute Fish */}
          <ellipse cx="410" cy="184" rx="12" ry="6" fill="#facc15" />
          <polygon points="396,184 388,178 388,190" fill="#facc15" />
          <ellipse cx="545" cy="182" rx="11" ry="5" fill="#fb7185" />
          <polygon points="558,182 566,177 566,187" fill="#fb7185" />
          <text x="476" y="225" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0369a1">Nelayan · Ikan · Jalur Kapal</text>
          <text x="476" y="246" textAnchor="middle" fontSize="12" fill="#0284c7">Sumber pangan &amp; transportasi laut</text>
        </svg>
      );

    case 'conservation':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto rounded-2xl border border-slate-200 bg-emerald-50" aria-label="Menjaga Daratan dan Lautan">
          <rect width="640" height="280" fill="#f0fdf4" />
          {/* Tree planting */}
          <circle cx="150" cy="110" r="46" fill="#22c55e" />
          <circle cx="125" cy="122" r="32" fill="#16a34a" />
          <rect x="142" y="140" width="16" height="60" rx="4" fill="#92400e" />
          <text x="150" y="228" textAnchor="middle" fontSize="14" fontWeight="700" fill="#065f46">Tanam Pohon</text>

          {/* Trash bin */}
          <rect x="290" y="108" width="60" height="84" rx="8" fill="#0284c7" />
          <rect x="282" y="96" width="76" height="14" rx="5" fill="#0369a1" />
          <path d="M310 135 L320 122 L330 135 M320 122 V165" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="320" y="228" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369a1">Buang Sampah di Tempatnya</text>

          {/* Coral protection */}
          <path d="M445 190 Q465 130 485 190 Q505 120 525 190 Q545 140 565 190" stroke="#f43f5e" strokeWidth="12" strokeLinecap="round" fill="none" />
          <ellipse cx="505" cy="120" rx="14" ry="8" fill="#facc15" />
          <polygon points="520,120 530,113 530,127" fill="#facc15" />
          <text x="505" y="228" textAnchor="middle" fontSize="14" fontWeight="700" fill="#be123c">Jaga Terumbu Karang</text>
        </svg>
      );

    case 'biotic_abiotic':
      return (
        <svg viewBox="0 0 640 300" className="w-full h-auto rounded-2xl border border-slate-200 bg-white" aria-label="Komponen Biotik dan Abiotik">
          {/* Biotic Side */}
          <rect x="16" y="16" width="296" height="268" rx="16" fill="#f0fdf4" stroke="#86efac" strokeWidth="2" />
          <text x="164" y="48" textAnchor="middle" fontSize="17" fontWeight="700" fill="#15803d" fontFamily="Outfit, sans-serif">Komponen Biotik (Hidup)</text>
          {/* Plant */}
          <rect x="78" y="140" width="10" height="45" fill="#78350f" />
          <circle cx="83" cy="122" r="26" fill="#22c55e" />
          {/* Cute Rabbit */}
          <ellipse cx="176" cy="162" rx="22" ry="18" fill="#f5d0a9" />
          <ellipse cx="168" cy="134" rx="5" ry="15" fill="#f5d0a9" />
          <ellipse cx="182" cy="134" rx="5" ry="15" fill="#f5d0a9" />
          <circle cx="185" cy="158" r="2.5" fill="#0f172a" />
          {/* Mushroom */}
          <rect x="242" y="158" width="12" height="24" rx="4" fill="#fef3c7" />
          <path d="M226 160 C226 135, 270 135, 270 160 Z" fill="#e11d48" />
          <text x="164" y="224" textAnchor="middle" fontSize="13" fontWeight="600" fill="#166534">Manusia · Hewan · Tumbuhan · Jamur</text>

          {/* Abiotic Side */}
          <rect x="328" y="16" width="296" height="268" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <text x="476" y="48" textAnchor="middle" fontSize="17" fontWeight="700" fill="#0369a1" fontFamily="Outfit, sans-serif">Komponen Abiotik (Tak Hidup)</text>
          {/* Sun */}
          <circle cx="405" cy="112" r="24" fill="#facc15" />
          {/* Water drop */}
          <path d="M476 92 C495 120, 495 144, 476 144 C457 144, 457 120, 476 92 Z" fill="#0ea5e9" />
          {/* Rock */}
          <path d="M525 162 Q545 128 580 144 Q595 165 572 172 L525 172 Z" fill="#94a3b8" />
          <text x="476" y="224" textAnchor="middle" fontSize="13" fontWeight="600" fill="#334155">Matahari · Air · Tanah · Udara · Batu</text>
        </svg>
      );

    case 'relationships':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto rounded-2xl border border-slate-200 bg-sky-50" aria-label="Hubungan Antarkomponen Ekosistem">
          <rect width="640" height="280" fill="#f0f9ff" />
          <circle cx="95" cy="70" r="32" fill="#fde047" />
          <text x="95" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b45309">Cahaya Matahari</text>
          <path d="M135 76 L210 118" stroke="#f59e0b" strokeWidth="3" strokeDasharray="5 5" />

          {/* Plant */}
          <path d="M240 190 Q240 130 240 105" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="220" cy="135" rx="18" ry="9" fill="#22c55e" />
          <ellipse cx="260" cy="130" rx="18" ry="9" fill="#22c55e" />
          <text x="240" y="225" textAnchor="middle" fontSize="13" fontWeight="700" fill="#15803d">Tumbuhan</text>

          {/* Arrow to Rabbit */}
          <path d="M285 155 L350 155" stroke="#0284c7" strokeWidth="3" />
          <polygon points="350,150 362,155 350,160" fill="#0284c7" />

          {/* Rabbit */}
          <circle cx="405" cy="158" r="24" fill="#fed7aa" />
          <ellipse cx="395" cy="124" rx="6" ry="16" fill="#fed7aa" />
          <ellipse cx="414" cy="124" rx="6" ry="16" fill="#fed7aa" />
          <circle cx="415" cy="154" r="3" fill="#0f172a" />
          <text x="405" y="225" textAnchor="middle" fontSize="13" fontWeight="700" fill="#9a3412">Kelinci Makan Rumput</text>

          {/* Eagle */}
          <path d="M510 95 Q540 70 570 95 Q540 112 510 95 Z" fill="#92400e" />
          <text x="540" y="140" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350f">Elang Memangsa Ular</text>
        </svg>
      );

    case 'balance':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto rounded-2xl border border-slate-200 bg-emerald-50" aria-label="Menjaga Keseimbangan Ekosistem">
          <rect width="640" height="270" fill="#ecfdf5" />
          {/* Balance scale */}
          <polygon points="320,165 290,220 350,220" fill="#059669" />
          <rect x="140" y="155" width="360" height="10" rx="5" fill="#065f46" />
          {/* Left Pan: Biotik */}
          <circle cx="185" cy="112" r="38" fill="#ffffff" stroke="#10b981" strokeWidth="3" />
          <text x="185" y="108" textAnchor="middle" fontSize="14" fontWeight="700" fill="#065f46">Biotik</text>
          <text x="185" y="126" textAnchor="middle" fontSize="11" fill="#047857">Hewan &amp; Tumbuhan</text>
          {/* Right Pan: Abiotik */}
          <circle cx="455" cy="112" r="38" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <text x="455" y="108" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369a1">Abiotik</text>
          <text x="455" y="126" textAnchor="middle" fontSize="11" fill="#0284c7">Air, Tanah, Udara</text>
          <text x="320" y="248" textAnchor="middle" fontSize="15" fontWeight="700" fill="#065f46">
            Ekosistem Seimbang = Alam Lestari &amp; Kehidupan Nyaman
          </text>
        </svg>
      );

    default:
      return null;
  }
};

export const QuizIllustration: React.FC<{
  illustrationId: NonNullable<QuizQuestion['illustrationId']>;
}> = ({ illustrationId }) => {
  switch (illustrationId) {
    case 'pantai_selat':
      return (
        <svg viewBox="0 0 540 200" className="w-full max-w-md mx-auto h-auto rounded-xl border border-slate-200 bg-sky-50" aria-label="Ilustrasi Teluk menjorok ke daratan">
          <rect width="540" height="200" fill="#bae6fd" />
          {/* Land forming a U-shaped bay */}
          <path d="M0 40 L210 40 Q270 40 270 100 Q270 160 210 160 L0 160 Z" fill="#4ade80" />
          <path d="M0 160 L540 160 L540 200 L0 200 Z" fill="#fde68a" />
          {/* Ocean entering into the U shape */}
          <path d="M210 55 Q310 55 310 100 Q310 145 210 145 L540 145 L540 55 Z" fill="#0284c7" />
          {/* Arrow pointing to bay */}
          <circle cx="245" cy="100" r="18" fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="4 3" />
          <text x="115" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#065f46">Daratan Hijau</text>
          <text x="415" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">Lautan</text>
          <text x="245" y="105" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fef08a">?</text>
        </svg>
      );

    case 'menjaga_laut':
      return (
        <svg viewBox="0 0 540 190" className="w-full max-w-md mx-auto h-auto rounded-xl border border-slate-200 bg-sky-50" aria-label="Ilustrasi Menjaga Pantai dan Terumbu Karang">
          <rect width="540" height="190" fill="#e0f2fe" />
          <rect x="0" y="125" width="540" height="65" fill="#0284c7" />
          <path d="M0 125 Q120 110 180 145 L0 190 Z" fill="#fde68a" />
          {/* Trash bin on beach */}
          <rect x="44" y="88" width="38" height="46" rx="6" fill="#059669" />
          <rect x="40" y="80" width="46" height="10" rx="4" fill="#047857" />
          {/* Healthy coral & fish */}
          <path d="M310 175 Q325 135 340 175 Q355 130 370 175" stroke="#fb7185" strokeWidth="9" strokeLinecap="round" fill="none" />
          <ellipse cx="420" cy="152" rx="14" ry="7" fill="#facc15" />
          <polygon points="436,152 446,146 446,158" fill="#facc15" />
          <text x="270" y="45" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369a1">Pantai Bersih &amp; Terumbu Karang Terjaga</text>
        </svg>
      );

    case 'komponen_kolam':
      return (
        <svg viewBox="0 0 540 190" className="w-full max-w-md mx-auto h-auto rounded-xl border border-slate-200 bg-emerald-50" aria-label="Ilustrasi Ekosistem Kolam">
          <rect width="540" height="190" fill="#ecfdf5" />
          <circle cx="480" cy="40" r="24" fill="#fde047" />
          <ellipse cx="270" cy="128" rx="195" ry="50" fill="#0ea5e9" stroke="#94a3b8" strokeWidth="8" />
          {/* Lily pad & frog */}
          <ellipse cx="205" cy="122" rx="28" ry="12" fill="#22c55e" />
          <circle cx="205" cy="112" r="10" fill="#16a34a" />
          {/* Fish */}
          <ellipse cx="320" cy="135" rx="14" ry="7" fill="#fb923c" />
          <polygon points="336,135 345,129 345,141" fill="#fb923c" />
          <text x="480" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">Matahari</text>
          <text x="115" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">Batu &amp; Air</text>
        </svg>
      );

    case 'rantai_makanan_sawah':
      return (
        <svg viewBox="0 0 540 170" className="w-full max-w-md mx-auto h-auto rounded-xl border border-slate-200 bg-amber-50" aria-label="Ilustrasi Rantai Makanan Sawah">
          <rect width="540" height="170" fill="#fefce8" />
          {[
            { x: 54, label: 'Rumput', color: '#16a34a' },
            { x: 162, label: 'Belalang', color: '#65a30d' },
            { x: 270, label: 'Katak', color: '#059669' },
            { x: 378, label: 'Ular', color: '#0d9488' },
            { x: 486, label: 'Elang', color: '#b45309' },
          ].map((node, idx) => (
            <g key={node.label}>
              <rect x={node.x - 40} y="55" width="80" height="52" rx="10" fill="#ffffff" stroke={node.color} strokeWidth="2.5" />
              <text x={node.x} y="86" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
                {node.label}
              </text>
              {idx < 4 && (
                <path d={`M${node.x + 42} 81 L${node.x + 64} 81`} stroke="#64748b" strokeWidth="2.5" />
              )}
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
};
