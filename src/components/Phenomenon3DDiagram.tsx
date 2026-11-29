import React from 'react';
import { Maximize2, X } from 'lucide-react';
import { PhenomenonImpacts } from '../types/geology';

export type DiagramTab = 'process' | 'impact' | 'example';

interface Phenomenon3DDiagramProps {
  phenomenonId: string;
  title: string;
  visualTab: DiagramTab;
  onChangeVisualTab?: (tab: DiagramTab) => void;
  impacts?: PhenomenonImpacts;
  example3DTitle?: string;
  example3DDescription?: string;
  enlarged?: boolean;
  onEnlarge?: () => void;
  onCloseEnlarge?: () => void;
}

const RenderProcessSvg: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'lapisan-bumi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Lapisan Bumi">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          {/* Outer Earth Shell (Kerak) */}
          <circle cx="145" cy="96" r="78" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.5" />
          {/* Continents on left half */}
          <path d="M92 52 Q115 62 110 88 Q90 105 78 78 Z" fill="#4d7c0f" />
          <path d="M84 114 Q112 122 108 148 Q84 142 80 124 Z" fill="#3f6212" />
          {/* Cutaway wedge (Mantel, Inti Luar, Inti Dalam) */}
          <path d="M145 96 L145 18 A78 78 0 0 1 223 96 Z" fill="#b91c1c" stroke="#f87171" strokeWidth="1" />
          <path d="M145 96 L145 48 A48 48 0 0 1 193 96 Z" fill="#ea580c" stroke="#fdba74" strokeWidth="1" />
          <path d="M145 96 L145 72 A24 24 0 0 1 169 96 Z" fill="#facc15" stroke="#fef9c3" strokeWidth="1.2" />
          {/* Core center glow */}
          <circle cx="145" cy="96" r="14" fill="#fef08a" fillOpacity="0.85" />
          {/* Leader lines & labels */}
          <line x1="175" y1="24" x2="232" y2="24" stroke="#7dd3fc" strokeWidth="1.2" />
          <text x="236" y="27" fill="#bae6fd" fontSize="9.5" fontWeight="600">Kerak (5–70 km)</text>
          <line x1="196" y1="54" x2="232" y2="54" stroke="#fca5a5" strokeWidth="1.2" />
          <text x="236" y="57" fill="#fecaca" fontSize="9.5" fontWeight="600">Mantel (2.900 km)</text>
          <line x1="184" y1="80" x2="232" y2="86" stroke="#fdba74" strokeWidth="1.2" />
          <text x="236" y="89" fill="#fed7aa" fontSize="9.5" fontWeight="600">Inti Luar (Cair)</text>
          <line x1="162" y1="96" x2="232" y2="118" stroke="#fef08a" strokeWidth="1.2" />
          <text x="236" y="121" fill="#fef08a" fontSize="9.5" fontWeight="600">Inti Dalam (~5.500°C)</text>
          <text x="236" y="152" fill="#94a3b8" fontSize="8.5">Arus konveksi mantel</text>
          <text x="236" y="164" fill="#94a3b8" fontSize="8.5">penggerak lempeng</text>
        </svg>
      );

    case 'subduksi-lipatan':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Subduksi dan Lipatan">
          <defs>
            <linearGradient id="mag1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
            <linearGradient id="sea1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <path d="M16 140 L344 140 L344 176 L16 176 Z" fill="url(#mag1)" />
          <path d="M16 95 L130 95 L205 162 L175 174 L105 115 L16 115 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
          <path d="M16 62 L125 62 L125 95 L16 95 Z" fill="url(#sea1)" />
          <path d="M125 82 Q160 36 195 72 Q230 102 265 44 Q300 18 344 68 L344 140 L155 140 L125 95 Z" fill="#785e47" stroke="#b89b72" strokeWidth="1.5" />
          <path d="M125 72 Q160 28 195 62 Q230 92 265 36 Q300 12 344 60" fill="none" stroke="#4ade80" strokeWidth="5" />
          <path d="M132 102 Q165 65 198 92 Q232 118 268 72 Q305 46 344 88" fill="none" stroke="#d6b47c" strokeWidth="4" />
          <path d="M62 105 L108 130" stroke="#fbbf24" strokeWidth="2.5" />
          <path d="M325 32 L292 32" stroke="#f59e0b" strokeWidth="2.5" />
          <polygon points="292,27 282,32 292,37" fill="#f59e0b" />
          <polygon points="105,123 114,133 100,132" fill="#fbbf24" />
          <text x="24" y="54" fill="#bae6fd" fontSize="10" fontWeight="600">Lempeng Samudra</text>
          <text x="155" y="24" fill="#fde68a" fontSize="10" fontWeight="600">Antiklinal (Puncak)</text>
          <text x="200" y="106" fill="#e2e8f0" fontSize="9.5">Sinklinal</text>
          <text x="235" y="162" fill="#fed7aa" fontSize="10" fontWeight="600">Astenosfer (Konveksi)</text>
        </svg>
      );

    case 'patahan-horst-graben':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Patahan Horst dan Graben">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <polygon points="24,52 126,52 146,36 44,36" fill="#4d7c0f" stroke="#a3e635" strokeWidth="1" />
          <polygon points="24,52 126,52 126,144 24,144" fill="#927452" stroke="#d6b47c" strokeWidth="1" />
          <rect x="24" y="82" width="102" height="20" fill="#6e5c4f" />
          <rect x="24" y="114" width="102" height="30" fill="#475569" />
          <polygon points="132,96 228,96 248,80 152,80" fill="#4d7c0f" stroke="#a3e635" strokeWidth="1" />
          <polygon points="132,96 228,96 228,168 132,168" fill="#927452" stroke="#d6b47c" strokeWidth="1" />
          <rect x="132" y="120" width="96" height="18" fill="#6e5c4f" />
          <rect x="132" y="144" width="96" height="24" fill="#475569" />
          <polygon points="234,52 336,52 350,36 252,36" fill="#4d7c0f" stroke="#a3e635" strokeWidth="1" />
          <polygon points="234,52 336,52 336,144 234,144" fill="#927452" stroke="#d6b47c" strokeWidth="1" />
          <rect x="234" y="82" width="102" height="20" fill="#6e5c4f" />
          <rect x="234" y="114" width="102" height="30" fill="#475569" />
          <line x1="129" y1="36" x2="129" y2="168" stroke="#fb923c" strokeWidth="2.5" strokeDasharray="4 3" />
          <line x1="231" y1="36" x2="231" y2="168" stroke="#fb923c" strokeWidth="2.5" strokeDasharray="4 3" />
          <path d="M180 42 L180 76" stroke="#fb7185" strokeWidth="2.5" />
          <polygon points="175,74 180,84 185,74" fill="#fb7185" />
          <text x="54" y="26" fill="#fde68a" fontSize="10" fontWeight="600">HORST (Naik)</text>
          <text x="258" y="26" fill="#fde68a" fontSize="10" fontWeight="600">HORST (Naik)</text>
          <text x="148" y="34" fill="#fda4af" fontSize="10" fontWeight="700">GRABEN (Turun)</text>
          <text x="86" y="178" fill="#fdba74" fontSize="9.5">Bidang Sesar / Patahan</text>
        </svg>
      );

    case 'vulkanisme-intrusi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Vulkanisme Intrusi dan Erupsi">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="22" y="106" width="316" height="66" fill="#57534e" stroke="#a8a29e" strokeWidth="1" />
          <rect x="22" y="128" width="316" height="18" fill="#78716c" />
          <polygon points="95,106 168,36 192,36 265,106" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
          <ellipse cx="180" cy="164" rx="75" ry="18" fill="#ea580c" stroke="#fde047" strokeWidth="1.2" />
          <rect x="172" y="38" width="16" height="122" fill="#f97316" />
          <rect x="75" y="124" width="98" height="8" rx="3" fill="#fb923c" />
          <path d="M225 106 Q262 72 298 106 Z" fill="#4d7c0f" stroke="#a3e635" strokeWidth="1" />
          <path d="M234 108 Q262 84 290 108 Z" fill="#f97316" stroke="#fde047" strokeWidth="1" />
          <circle cx="176" cy="24" r="9" fill="#cbd5e1" fillOpacity="0.7" />
          <circle cx="188" cy="18" r="11" fill="#e2e8f0" fillOpacity="0.6" />
          <text x="24" y="118" fill="#fdba74" fontSize="9.5" fontWeight="600">Intrusi Sill</text>
          <text x="234" y="70" fill="#fde68a" fontSize="9.5" fontWeight="600">Intrusi Lakolit</text>
          <text x="195" y="166" fill="#fef08a" fontSize="9.5" fontWeight="600">Batolit / Dapur Magma</text>
          <text x="198" y="34" fill="#fca5a5" fontSize="9.5" fontWeight="600">Erupsi Kawah</text>
        </svg>
      );

    case 'seisme-megathrust':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Seisme Hiposentrum dan Episentrum">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <polygon points="34,56 300,56 334,34 68,34" fill="#3f6212" stroke="#84cc16" strokeWidth="1" />
          <rect x="34" y="56" width="266" height="114" fill="#334155" fillOpacity="0.82" stroke="#64748b" strokeWidth="1.2" />
          <circle cx="167" cy="128" r="42" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="167" cy="128" r="26" fill="none" stroke="#fb7185" strokeWidth="2" />
          <circle cx="167" cy="128" r="8" fill="#ef4444" stroke="#fef08a" strokeWidth="1.5" />
          <line x1="167" y1="120" x2="167" y2="45" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 3" />
          <ellipse cx="167" cy="45" rx="22" ry="7" fill="none" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="167" cy="45" r="4" fill="#fbbf24" />
          <rect x="206" y="30" width="12" height="18" fill="#cbd5e1" />
          <rect x="224" y="24" width="14" height="24" fill="#94a3b8" />
          <text x="195" y="22" fill="#fde68a" fontSize="10" fontWeight="600">Episentrum (Permukaan)</text>
          <text x="48" y="132" fill="#fda4af" fontSize="10" fontWeight="600">Hiposentrum</text>
          <text x="215" y="128" fill="#7dd3fc" fontSize="9.5">Gelombang P &amp; S</text>
        </svg>
      );

    case 'pelapukan-abrasi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Pelapukan Karst dan Abrasi">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="165" y="110" width="175" height="60" fill="#0284c7" fillOpacity="0.72" />
          <path d="M165 112 Q185 104 205 112 T245 112 T285 112 T335 112" fill="none" stroke="#bae6fd" strokeWidth="2.5" />
          <path d="M24 55 L170 55 L170 96 L124 96 L124 148 L170 148 L170 170 L24 170 Z" fill="#927452" stroke="#d6b47c" strokeWidth="1.3" />
          <path d="M40 55 Q52 24 68 55 M78 55 Q95 18 112 55" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
          <line x1="60" y1="14" x2="55" y2="26" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="95" y1="12" x2="90" y2="24" stroke="#38bdf8" strokeWidth="1.8" />
          <path d="M245 124 L138 124" stroke="#38bdf8" strokeWidth="2.5" />
          <polygon points="142,119 130,124 142,129" fill="#38bdf8" />
          <text x="122" y="42" fill="#e2e8f0" fontSize="9.5" fontWeight="600">Pelapukan Karst</text>
          <text x="176" y="96" fill="#7dd3fc" fontSize="10" fontWeight="600">Ceruk Abrasi Ombak</text>
        </svg>
      );

    case 'ablasi-deflasi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Ablasi Sungai dan Deflasi Batu Jamur">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <path d="M20 52 L75 130 L132 52 L168 52 L168 168 L20 168 Z" fill="#6e5c4f" stroke="#a89074" strokeWidth="1.2" />
          <polygon points="62,112 88,112 75,130" fill="#38bdf8" />
          <text x="32" y="34" fill="#7dd3fc" fontSize="10" fontWeight="600">Ablasi (Ngarai V)</text>
          <line x1="184" y1="20" x2="184" y2="170" stroke="#334155" strokeDasharray="3 3" />
          <rect x="196" y="142" width="144" height="26" fill="#c29b61" />
          <path d="M225 46 L312 46 L305 84 L282 84 L280 142 L256 142 L254 84 L232 84 Z" fill="#b89b72" stroke="#fde68a" strokeWidth="1.2" />
          <path d="M196 112 L252 112" stroke="#fbbf24" strokeWidth="2.2" />
          <polygon points="248,107 258,112 248,117" fill="#fbbf24" />
          <circle cx="212" cy="124" r="2" fill="#fde68a" />
          <circle cx="228" cy="128" r="2" fill="#fde68a" />
          <circle cx="242" cy="118" r="2" fill="#fde68a" />
          <text x="208" y="34" fill="#fde68a" fontSize="10" fontWeight="600">Deflasi (Batu Jamur)</text>
          <text x="200" y="102" fill="#fed7aa" fontSize="9">Angin + Pasir</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Diagram 3D Sedimentasi Delta dan Gumuk Pasir">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="150" y="45" width="190" height="125" fill="#0369a1" fillOpacity="0.72" />
          <path d="M20 45 L160 45 L145 170 L20 170 Z" fill="#3f6212" stroke="#84cc16" strokeWidth="1" />
          <path d="M20 92 L145 92 L245 64 L255 96 L240 132 L145 104 Z" fill="#d6b47c" stroke="#fde68a" strokeWidth="1" />
          <path d="M20 98 L145 98 L242 74 M145 98 L248 98 M145 98 L234 124" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
          <path d="M45 152 Q75 118 105 152 Q75 142 45 152 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
          <text x="178" y="34" fill="#5eead4" fontSize="10" fontWeight="600">Delta Kipas Bercabang</text>
          <text x="28" y="164" fill="#fde68a" fontSize="9.5" fontWeight="600">Gumuk Pasir Barchan</text>
        </svg>
      );
  }
};

const RenderImpactSvg: React.FC<{ id: string }> = ({ id }) => {
  const configs: Record<
    string,
    { posTitle: string; posSub: string; negTitle: string; negSub: string; scene: 'magnet' | 'fold' | 'fault' | 'volcano' | 'quake' | 'coast' | 'river' | 'delta' }
  > = {
    'lapisan-bumi': {
      posTitle: 'Perisai Magnetik & Geotermal',
      posSub: 'Inti cair lindungi atmosfer & panas bumi',
      negTitle: 'Zona Rawan Tektonik-Vulkanik',
      negSub: 'Konveksi mantel picu gempa & erupsi',
      scene: 'magnet',
    },
    'subduksi-lipatan': {
      posTitle: 'Hulu Air & Jebakan Migas',
      posSub: 'Pegunungan tangkap hujan & antiklinal migas',
      negTitle: 'Longsor & Gempa Subduksi',
      negSub: 'Lereng curam labil & guncangan lempeng',
      scene: 'fold',
    },
    'patahan-horst-graben': {
      posTitle: 'Danau Tektonik & Geowisata',
      posSub: 'Cekungan graben jadi danau subur & air panas',
      negTitle: 'Gempa Sesar Dangkal',
      negSub: 'Pergeseran patahan merusak & tebing runtuh',
      scene: 'fault',
    },
    'vulkanisme-intrusi': {
      posTitle: 'Tanah Andosol Subur & PLTP',
      posSub: 'Abu lapuk suburkan pertanian & energi bersih',
      negTitle: 'Awan Panas & Lahar Dingin',
      negSub: 'Material piroklastik ancam pemukiman lereng',
      scene: 'volcano',
    },
    'seisme-megathrust': {
      posTitle: 'Pelepas Tegangan & Peta Bumi',
      posSub: 'Rilis regangan kerak & citra seismik dalam',
      negTitle: 'Kerusakan Bangunan & Tsunami',
      negSub: 'Guncangan merusak, likuefaksi & gelombang laut',
      scene: 'quake',
    },
    'pelapukan-abrasi': {
      posTitle: 'Tanah Subur & Wisata Karst',
      posSub: 'Pelapukan bentuk tanah + gua & tebing laut',
      negTitle: 'Abrasi Pesisir & Sinkhole',
      negSub: 'Pengikisan pantai, kerusakan batu & amblas',
      scene: 'coast',
    },
    'ablasi-deflasi': {
      posTitle: 'Singkapan Fosil & Geowisata',
      posSub: 'Lembah eksotis & Bukit Jamur unik',
      negTitle: 'Hilang Topsoil & Banjir Bandang',
      negSub: 'Tanah subur terkikis & pendangkalan waduk',
      scene: 'river',
    },
    'sedimentasi-delta': {
      posTitle: 'Lahan Sawah Delta & Tambak',
      posSub: 'Dataran aluvial subur & benteng gumuk pasir',
      negTitle: 'Pendangkalan Muara & Rob',
      negSub: 'Alur pelabuhan dangkal & luapan banjir',
      scene: 'delta',
    },
  };

  const c = configs[id] ?? configs['sedimentasi-delta'];

  return (
    <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label={`Ilustrasi Dampak ${c.posTitle}`}>
      <rect width="360" height="190" rx="8" fill="#08121e" />
      {/* Left Card: Dampak Positif */}
      <rect x="12" y="14" width="162" height="162" rx="8" fill="#06281e" stroke="#10b981" strokeWidth="1.2" />
      <text x="24" y="34" fill="#34d399" fontSize="10" fontWeight="700">DAMPAK POSITIF (+)</text>
      {/* Positive Visual Motif */}
      {c.scene === 'magnet' && (
        <g>
          <circle cx="93" cy="86" r="24" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
          <ellipse cx="93" cy="86" rx="44" ry="18" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 2" />
          <ellipse cx="93" cy="86" rx="54" ry="26" fill="none" stroke="#6ee7b7" strokeWidth="1" strokeDasharray="3 2" />
        </g>
      )}
      {c.scene === 'fold' && (
        <g>
          <path d="M26 112 Q58 68 92 94 Q124 72 158 112 Z" fill="#15803d" stroke="#4ade80" strokeWidth="1.3" />
          <path d="M58 62 L58 76 M92 58 L92 78 M124 62 L124 76" stroke="#38bdf8" strokeWidth="2" />
        </g>
      )}
      {c.scene === 'fault' && (
        <g>
          <rect x="26" y="72" width="38" height="44" fill="#4d7c0f" />
          <rect x="120" y="72" width="38" height="44" fill="#4d7c0f" />
          <rect x="64" y="92" width="56" height="24" fill="#0284c7" />
          <text x="72" y="108" fill="#bae6fd" fontSize="8.5" fontWeight="600">Danau</text>
        </g>
      )}
      {c.scene === 'volcano' && (
        <g>
          <polygon points="36,114 78,66 108,66 148,114" fill="#475569" />
          <path d="M26 114 L158 114 L158 124 L26 124 Z" fill="#15803d" />
          <circle cx="52" cy="105" r="7" fill="#22c55e" />
          <circle cx="136" cy="105" r="7" fill="#22c55e" />
        </g>
      )}
      {c.scene === 'quake' && (
        <g>
          <polyline points="28,92 52,92 64,66 78,116 94,74 108,104 122,92 154,92" fill="none" stroke="#34d399" strokeWidth="2.2" />
          <text x="58" y="122" fill="#a7f3d0" fontSize="8.5">Pemetaan Lapisan</text>
        </g>
      )}
      {(c.scene === 'coast' || c.scene === 'river' || c.scene === 'delta') && (
        <g>
          <path d="M28 112 Q60 66 94 112 Q128 72 156 112 Z" fill="#16a34a" stroke="#86efac" strokeWidth="1" />
          <rect x="28" y="110" width="128" height="14" fill="#0284c7" fillOpacity="0.8" />
        </g>
      )}
      <text x="24" y="142" fill="#ecfdf5" fontSize="9.5" fontWeight="700">{c.posTitle}</text>
      <text x="24" y="157" fill="#a7f3d0" fontSize="8.2">{c.posSub}</text>

      {/* Right Card: Dampak Negatif */}
      <rect x="186" y="14" width="162" height="162" rx="8" fill="#2b0f18" stroke="#f43f5e" strokeWidth="1.2" />
      <text x="198" y="34" fill="#fda4af" fontSize="10" fontWeight="700">DAMPAK NEGATIF (-)</text>
      {/* Negative Visual Motif */}
      <g>
        <path d="M210 114 L250 64 L274 88 L302 68 L328 114 Z" fill="#475569" stroke="#fb7185" strokeWidth="1.2" />
        {/* Warning fracture / wave / pyroclastic flash */}
        <polyline points="246,66 258,84 248,96 266,114" fill="none" stroke="#facc15" strokeWidth="2.4" />
        <circle cx="305" cy="72" r="10" fill="#ef4444" fillOpacity="0.65" />
      </g>
      <text x="198" y="142" fill="#fff1f2" fontSize="9.5" fontWeight="700">{c.negTitle}</text>
      <text x="198" y="157" fill="#fecdd3" fontSize="8.2">{c.negSub}</text>
    </svg>
  );
};

const RenderExampleSvg: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'lapisan-bumi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Lempeng Nusantara">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="20" y="128" width="320" height="44" fill="#b91c1c" />
          <polygon points="20,96 140,96 165,128 20,128" fill="#1e293b" stroke="#64748b" />
          <polygon points="120,74 260,74 260,128 135,128" fill="#3f6212" stroke="#84cc16" />
          <polygon points="260,92 340,92 340,128 260,128" fill="#0f172a" stroke="#64748b" />
          {/* Island arcs */}
          <polygon points="145,74 162,48 180,74" fill="#65a30d" />
          <polygon points="190,74 210,44 232,74" fill="#65a30d" />
          <path d="M36 86 L95 86" stroke="#fbbf24" strokeWidth="2.5" />
          <polygon points="92,81 102,86 92,91" fill="#fbbf24" />
          <path d="M324 82 L274 82" stroke="#38bdf8" strokeWidth="2.5" />
          <polygon points="278,77 268,82 278,87" fill="#38bdf8" />
          <text x="24" y="64" fill="#fde68a" fontSize="9.5" fontWeight="600">Indo-Australia</text>
          <text x="148" y="34" fill="#86efac" fontSize="9.5" fontWeight="700">Lempeng Eurasia (RI)</text>
          <text x="275" y="64" fill="#7dd3fc" fontSize="9.5" fontWeight="600">Pasifik</text>
          <text x="122" y="155" fill="#fed7aa" fontSize="9.5" fontWeight="600">Astenosfer Nusantara</text>
        </svg>
      );

    case 'subduksi-lipatan':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Bukit Barisan dan Palung Jawa">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="20" y="95" width="110" height="72" fill="#0369a1" fillOpacity="0.82" />
          <path d="M120 96 L152 44 L185 80 L220 34 L256 76 L295 40 L340 88 L340 167 L120 167 Z" fill="#15803d" stroke="#86efac" strokeWidth="1.2" />
          <path d="M120 124 Q160 88 205 118 Q250 144 295 104 L340 126" fill="none" stroke="#d6b47c" strokeWidth="4" />
          <text x="28" y="84" fill="#bae6fd" fontSize="9.5" fontWeight="600">Palung Jawa–Sumatra</text>
          <text x="165" y="24" fill="#fde68a" fontSize="10" fontWeight="700">Pegunungan Bukit Barisan</text>
        </svg>
      );

    case 'patahan-horst-graben':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Ngarai Sianok Sesar Semangko">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <polygon points="22,42 126,42 142,28 40,28" fill="#16a34a" />
          <rect x="22" y="42" width="104" height="122" fill="#785e47" stroke="#d6b47c" />
          <polygon points="234,42 338,42 350,28 250,28" fill="#16a34a" />
          <rect x="234" y="42" width="104" height="122" fill="#785e47" stroke="#d6b47c" />
          <rect x="126" y="114" width="108" height="50" fill="#3f6212" />
          <path d="M168 114 Q188 136 172 164" fill="none" stroke="#38bdf8" strokeWidth="12" />
          <text x="126" y="26" fill="#fde68a" fontSize="10" fontWeight="700">Ngarai Sianok · Sumbar</text>
          <text x="135" y="106" fill="#fda4af" fontSize="9" fontWeight="600">Zona Graben Semangko</text>
        </svg>
      );

    case 'vulkanisme-intrusi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Gunung Merapi">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <polygon points="35,164 156,44 204,44 325,164" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
          <polygon points="35,164 95,104 265,104 325,164" fill="#15803d" fillOpacity="0.65" />
          {/* Glowing lava dome & flow */}
          <ellipse cx="180" cy="44" rx="18" ry="8" fill="#f97316" />
          <path d="M180 48 Q198 88 228 132" fill="none" stroke="#fb923c" strokeWidth="5" />
          <circle cx="174" cy="24" r="10" fill="#e2e8f0" fillOpacity="0.7" />
          <circle cx="190" cy="18" r="12" fill="#cbd5e1" fillOpacity="0.6" />
          <text x="218" y="34" fill="#fde68a" fontSize="10" fontWeight="700">Gunung Merapi (Strato)</text>
          <text x="228" y="96" fill="#fed7aa" fontSize="9">Aliran Lava Kali Gendol</text>
        </svg>
      );

    case 'seisme-megathrust':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Tsunami Megathrust Aceh">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="20" y="114" width="215" height="56" fill="#0369a1" />
          {/* Giant tsunami crest */}
          <path d="M85 114 Q155 42 188 114 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.5" />
          <rect x="230" y="96" width="110" height="74" fill="#3f6212" />
          {/* Coastal town */}
          <rect x="255" y="76" width="18" height="20" fill="#e2e8f0" />
          <polygon points="252,76 264,66 276,76" fill="#dc2626" />
          <rect x="285" y="70" width="20" height="26" fill="#cbd5e1" />
          <polygon points="282,70 295,58 308,70" fill="#dc2626" />
          <text x="28" y="42" fill="#7dd3fc" fontSize="10" fontWeight="700">Megathrust Aceh &amp; Selatan Jawa</text>
          <text x="225" y="52" fill="#fecdd3" fontSize="9.5" fontWeight="600">Pesisir &amp; Sirene Tsunami</text>
        </svg>
      );

    case 'pelapukan-abrasi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Karst Gunungsewu dan Tanah Lot">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          {/* Left: Karst Gunungsewu hills */}
          <path d="M18 164 L18 112 Q45 64 76 112 Q105 56 138 112 Q165 68 188 112 L188 164 Z" fill="#16a34a" stroke="#bbf7d0" strokeWidth="1" />
          {/* Right: Tanah Lot sea stack */}
          <rect x="188" y="124" width="152" height="40" fill="#0284c7" />
          <polygon points="242,132 252,82 296,82 308,132" fill="#78716c" stroke="#d6d3d1" />
          <rect x="266" y="64" width="16" height="18" fill="#1e293b" />
          <polygon points="262,64 274,44 286,64" fill="#0f172a" stroke="#94a3b8" />
          <text x="26" y="40" fill="#86efac" fontSize="9.5" fontWeight="700">Karst Gunungsewu (DIY)</text>
          <text x="218" y="34" fill="#7dd3fc" fontSize="9.5" fontWeight="700">Tebing Tanah Lot (Bali)</text>
        </svg>
      );

    case 'ablasi-deflasi':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Bukit Jamur Bungah Gresik">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="20" y="140" width="320" height="30" fill="#a16207" />
          {/* Left: Bengawan Solo valley */}
          <path d="M20 74 L74 140 L130 74 Z" fill="#38bdf8" fillOpacity="0.85" />
          {/* Right: Bukit Jamur Bungah Gresik */}
          <rect x="234" y="88" width="26" height="54" fill="#927452" stroke="#d6b47c" />
          <ellipse cx="247" cy="72" rx="58" ry="22" fill="#b89b72" stroke="#fde68a" strokeWidth="1.3" />
          <path d="M168 118 L224 118" stroke="#fbbf24" strokeWidth="2.2" />
          <polygon points="220,113 230,118 220,123" fill="#fbbf24" />
          <text x="24" y="42" fill="#7dd3fc" fontSize="9.5" fontWeight="700">Lembah Bengawan Solo</text>
          <text x="176" y="36" fill="#fde68a" fontSize="9.5" fontWeight="700">Bukit Jamur Bungah, Gresik</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" role="img" aria-label="Gambar 3D Contoh Delta Mahakam dan Gumuk Pasir">
          <rect width="360" height="190" rx="8" fill="#08121e" />
          <rect x="140" y="36" width="200" height="134" fill="#0369a1" />
          <rect x="20" y="36" width="125" height="134" fill="#15803d" />
          {/* Delta Mahakam lobes */}
          <path d="M135 66 L265 44 L276 80 L254 114 L135 96 Z" fill="#22c55e" stroke="#86efac" strokeWidth="1.2" />
          <path d="M20 82 L140 82 L262 56 M140 82 L270 82 M140 82 L248 106" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
          {/* Parangkusumo dune */}
          <path d="M158 156 Q204 114 252 156 Q204 142 158 156 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1.2" />
          <text x="155" y="28" fill="#5eead4" fontSize="9.5" fontWeight="700">Delta Mahakam (Kaltim)</text>
          <text x="148" y="168" fill="#fde68a" fontSize="9" fontWeight="700">Gumuk Pasir Parangkusumo</text>
        </svg>
      );
  }
};

export const Phenomenon3DDiagram: React.FC<Phenomenon3DDiagramProps> = ({
  phenomenonId,
  title,
  visualTab,
  onChangeVisualTab,
  impacts,
  example3DTitle,
  example3DDescription,
  enlarged = false,
  onEnlarge,
  onCloseEnlarge,
}) => {
  const renderSvg = () => {
    if (visualTab === 'impact') return <RenderImpactSvg id={phenomenonId} />;
    if (visualTab === 'example') return <RenderExampleSvg id={phenomenonId} />;
    return <RenderProcessSvg id={phenomenonId} />;
  };

  if (enlarged) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Visual 3D: ${title}`}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
      >
        <div className="w-full max-w-3xl rounded-xl border border-slate-700 bg-[#0c1624] p-5 shadow-2xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-medium text-amber-300">
                {visualTab === 'process'
                  ? 'Diagram Penampang Proses 3D'
                  : visualTab === 'impact'
                    ? 'Infografis Dampak Positif & Negatif'
                    : example3DTitle ?? 'Gambar 3D Contoh Nyata Indonesia'}
              </div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
            </div>
            <div className="flex items-center gap-2">
              {onChangeVisualTab && (
                <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-xs">
                  {(
                    [
                      { id: 'process', label: 'Proses 3D' },
                      { id: 'impact', label: 'Gambar Dampak' },
                      { id: 'example', label: 'Contoh 3D RI' },
                    ] as Array<{ id: DiagramTab; label: string }>
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onChangeVisualTab(t.id)}
                      className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                        visualTab === t.id
                          ? 'bg-amber-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={onCloseEnlarge}
                className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                aria-label="Tutup Gambar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-800">
            {renderSvg()}
          </div>

          {visualTab === 'impact' && impacts && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-3">
                <div className="font-semibold text-emerald-300">Dampak Positif</div>
                <ul className="mt-1 space-y-1 text-slate-200">
                  {impacts.positive.map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-rose-500/30 bg-rose-950/30 p-3">
                <div className="font-semibold text-rose-300">Dampak Negatif</div>
                <ul className="mt-1 space-y-1 text-slate-200">
                  {impacts.negative.map((n) => (
                    <li key={n}>· {n}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {visualTab === 'example' && example3DDescription && (
            <p className="mt-3 rounded-lg border border-slate-800 bg-slate-900/75 p-3 text-xs text-slate-200">
              {example3DDescription}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-lg border border-slate-700/80 bg-[#08121e]">
      <div className="aspect-[16/9] w-full">{renderSvg()}</div>
      {onEnlarge && (
        <button
          type="button"
          onClick={onEnlarge}
          title="Perbesar Visual"
          className="absolute right-1.5 bottom-1.5 inline-flex items-center gap-1 rounded bg-slate-900/90 border border-slate-700 px-2 py-0.5 text-[10px] font-medium text-slate-200 hover:border-amber-400 hover:text-white"
        >
          <Maximize2 className="h-3 w-3 text-amber-400" />
          Perbesar
        </button>
      )}
    </div>
  );
};
