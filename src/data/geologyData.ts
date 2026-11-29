import {
  FieldSpecimen,
  PhenomenonPoint,
  QuizQuestion,
  TeacherSectionData,
} from '../types/geology';

export const EARTH_LAYERS_TOPIC: PhenomenonPoint = {
  id: 'lapisan-bumi',
  index: 0,
  title: 'Struktur Lapisan Bumi (Litosfer hingga Inti Dalam)',
  shortLabel: '0 · Lapisan Bumi',
  force: 'struktur',
  layerLocation: 'Kedalaman 0–6.371 km (Kerak, Mantel/Astenosfer, Inti Luar, Inti Dalam)',
  roleSummary:
    'Memahami struktur berlapis bumi sebagai fondasi sumber energi Tenaga Endogen (konveksi mantel & panas inti) serta ruang terjadinya Tenaga Eksogen di permukaan kerak.',
  mechanism:
    'Bumi tersusun atas empat lapisan konsentris: (1) Kerak Bumi / Litosfer (padat tipis 5–70 km, terpecah menjadi lempeng tektonik), (2) Mantel & Astenosfer (silikat semi-plastis bersuhu 1.000–3.700 °C yang mengalami arus konveksi penggerak lempeng), (3) Inti Luar (besi-nikel cair 2.900–5.150 km pembangkit medan magnet bumi), dan (4) Inti Dalam (besi-nikel padat ~5.500 °C akibat tekanan ekstrem).',
  indonesiaExamples: [
    'Pertemuan 3 Lempeng Dunia di Kerak Nusantara: Indo-Australia, Eurasia, dan Pasifik',
    'Kerak Samudra Hindia menunjam di bawah Kerak Benua Sunda (Palung Jawa–Sumatra)',
    'Sabuk Vulkanik & Panas Bumi sepanjang busur kepulauan Indonesia',
  ],
  impacts: {
    summary:
      'Dinamika antar-lapisan bumi menjaga perisai magnetik planet sekaligus menggerakkan siklus tektonik dan vulkanik di permukaan.',
    positive: [
      'Inti luar cair membangkitkan medan magnet pelindung bumi dari radiasi angin surya.',
      'Arus konveksi mantel memicu siklus batuan, mineral logam, serta potensi energi panas bumi (geotermal).',
    ],
    negative: [
      'Ketidakstabilan arus konveksi memicu gesekan lempeng penyebab gempa megathrust dan letusan gunung api.',
      'Wilayah di atas zona tipis atau batas lempeng memiliki kerentanan bencana geologi tinggi.',
    ],
  },
  example3DTitle: 'Model 3D Pertemuan 3 Lempeng pada Kerak & Astenosfer Nusantara',
  example3DDescription:
    'Visualisasi 3D kerak kepulauan Indonesia di atas arus konveksi astenosfer tempat Lempeng Indo-Australia, Eurasia, dan Pasifik saling bertemu.',
  pinPosition: [0, -1.8, 2.2],
  cameraPosition: [0.4, 3.8, 11.2],
  cameraTarget: [0, 0.2, 0],
  accentHex: '#38bdf8',
};

export const DIORAMA_PHENOMENA: PhenomenonPoint[] = [
  {
    id: 'subduksi-lipatan',
    index: 1,
    title: 'Subduksi & Tektonisme Lipatan',
    shortLabel: '1 · Subduksi & Lipatan',
    force: 'endogen',
    layerLocation: 'Batas Lempeng Samudra–Benua & Kerak Atas (Kedalaman 0–150 km)',
    roleSummary:
      'Membangun rangkaian pegunungan lipatan (antiklinal–sinklinal) akibat tekanan horizontal konvergen antar-lempeng.',
    mechanism:
      'Lempeng Samudra Indo-Australia yang lebih padat menunjam (subduksi) di bawah Lempeng Benua Eurasia, menghasilkan gaya kompresi lateral yang melipat lapisan batuan sedimen plastis menjadi punggung lipatan (antiklinal) dan lembah lipatan (sinklinal).',
    indonesiaExamples: [
      'Pegunungan Bukit Barisan (Sumatra)',
      'Pegunungan Lipatan Kendeng & Rembang (Jawa Tengah–Timur)',
      'Pegunungan Jayawijaya (Papua)',
    ],
    impacts: {
      summary:
        'Lipatan dan subduksi menciptakan tulang punggung pegunungan Nusantara beserta sumber daya air dan mineralnya, namun juga menyimpan potensi gempa.',
      positive: [
        'Membentuk pegunungan tinggi penangkap hujan orografis dan hulu sungai besar bagi pertanian.',
        'Jebakan antiklinal pada batuan sedimen sering menjadi reservoir minyak bumi dan gas alam.',
      ],
      negative: [
        'Zona subduksi aktif berisiko tinggi memicu gempa bumi besar dan ketidakstabilan lereng curam.',
        'Topografi berbukit terjal menyulitkan pembangunan infrastruktur jalan dan rawan longsor.',
      ],
    },
    example3DTitle: 'Model 3D Pegunungan Bukit Barisan & Palung Jawa',
    example3DDescription:
      'Rangkaian punggung antiklinal dan lembah sinklinal Bukit Barisan di Sumatra yang terbentuk di sisi daratan akibat penunjaman Lempeng Indo-Australia.',
    pinPosition: [-6.4, 2.35, -0.4],
    cameraPosition: [-8.5, 4.6, 8.2],
    cameraTarget: [-5.8, 1.3, 0],
    accentHex: '#f59e0b',
  },
  {
    id: 'patahan-horst-graben',
    index: 2,
    title: 'Tektonisme Patahan (Horst & Graben)',
    shortLabel: '2 · Patahan Horst–Graben',
    force: 'endogen',
    layerLocation: 'Kerak Benua Bagian Atas (Zona Sesar Aktif 0–25 km)',
    roleSummary:
      'Membentuk lembah terban (graben) dan blok terangkat (horst) ketika batuan keras mengalami tekanan cepat hingga patah.',
    mechanism:
      'Ketika gaya tektonik melampaui batas elastisitas batuan yang getas/keras, lapisan kerak retak dan bergeser vertikal maupun mendatar sepanjang bidang sesar. Blok yang naik membentuk Horst, sedangkan blok yang turun membentuk Graben.',
    indonesiaExamples: [
      'Lembah Semangko / Sesar Besar Sumatra (termasuk Ngarai Sianok)',
      'Sesar Lembang (Jawa Barat)',
      'Sesar Palu–Koro (Sulawesi Tengah)',
    ],
    impacts: {
      summary:
        'Patahan menghasilkan lembah subur dan danau tektonik yang indah sekaligus menjadi jalur sesar aktif yang harus dimitigasi.',
      positive: [
        'Cekungan graben menampung air membentuk danau tektonik (Danau Singkarak, Danau Kerinci, Danau Poso).',
        'Rekahan patahan memunculkan mata air panas dan wisata tebing alam seperti Ngarai Sianok.',
      ],
      negative: [
        'Pergeseran mendadak pada bidang sesar aktif memicu gempa dangkal yang sangat merusak permukiman.',
        'Dinding tebing patahan yang terjal rawan mengalami longsor batu saat hujan deras atau gempa.',
      ],
    },
    example3DTitle: 'Model 3D Lembah Terban Ngarai Sianok & Sesar Semangko',
    example3DDescription:
      'Blok graben curam di Sumatra Barat yang diapit dua dataran tinggi (horst) dengan aliran sungai di dasar lembah patahan.',
    pinPosition: [-2.7, 1.95, 1.2],
    cameraPosition: [-3.2, 4.8, 7.6],
    cameraTarget: [-2.6, 1.1, 0.4],
    accentHex: '#f97316',
  },
  {
    id: 'vulkanisme-intrusi',
    index: 3,
    title: 'Vulkanisme, Intrusi & Erupsi Gunung Api',
    shortLabel: '3 · Vulkanisme & Intrusi',
    force: 'endogen',
    layerLocation: 'Astenosfer hingga Permukaan Kerak (Dapur Magma & Pipa Kawah)',
    roleSummary:
      'Memicu naiknya magma melalui intrusi (lakolit, sill, batolit) maupun ekstrusi yang membentuk kerucut gunung api strato Nusantara.',
    mechanism:
      'Pelelehan sebagian kerak akibat subduksi menghasilkan magma yang naik karena gaya apung dan tekanan gas. Magma yang membeku di dalam membentuk intrusi (lakolit cembung, sill sejajar lapisan), sedangkan yang menembus permukaan menghasilkan erupsi vulkanik.',
    indonesiaExamples: [
      'Gunung Merapi (DIY/Jawa Tengah) — Strato aktif',
      'Gunung Semeru & Bromo (Jawa Timur)',
      'Kaldera Danau Toba (Sumatra Utara)',
    ],
    impacts: {
      summary:
        'Vulkanisme menjadi berkah kesuburan tanah dan energi geotermal Indonesia, namun membutuhkan kewaspadaan terhadap bahaya letusan.',
      positive: [
        'Abu vulkanik yang lapuk menghasilkan tanah andosol yang sangat subur bagi pertanian hortikultura dan kopi.',
        'Menyediakan energi panas bumi (PLTP), cadangan pasir-batu konstruksi, serta objek wisata kawah.',
      ],
      negative: [
        'Erupsi eksplosif meluncurkan awan panas (wedhus gembel), hujan abu, dan gas beracun yang mengancam jiwa.',
        'Endapan material vulkanik di puncak dapat berubah menjadi banjir lahar dingin saat musim hujan.',
      ],
    },
    example3DTitle: 'Model 3D Kerucut Strato Gunung Merapi (DIY/Jawa Tengah)',
    example3DDescription:
      'Kerucut gunung api strato berlapis dengan kubah lava aktif di puncak serta aliran lava dan endapan piroklastik di lereng selatan.',
    pinPosition: [0.2, 4.15, -0.3],
    cameraPosition: [2.2, 5.4, 8.2],
    cameraTarget: [0.2, 2.2, -0.2],
    accentHex: '#ef4444',
  },
  {
    id: 'seisme-megathrust',
    index: 4,
    title: 'Seisme (Gempa Bumi Tektonik)',
    shortLabel: '4 · Seisme Megathrust',
    force: 'endogen',
    layerLocation: 'Zona Subduksi & Bidang Sesar (Hiposentrum 10–300 km)',
    roleSummary:
      'Melepaskan energi regangan elastis batuan secara tiba-tiba dalam bentuk gelombang seismik P, S, dan permukaan.',
    mechanism:
      'Kuncian gesekan antara dua lempeng di Hiposentrum melepaskan energi secara mendadak saat batas geser terlampaui. Gelombang seismik merambat ke titik tegak lurus di permukaan (Episentrum) dan memicu getaran daratan maupun tsunami jika dasar laut bergeser vertikal.',
    indonesiaExamples: [
      'Zona Megathrust Selatan Jawa & Barat Sumatra',
      'Gempa Aceh 2004 & Nias 2005',
      'Gempa Lombok & Palu 2018',
    ],
    impacts: {
      summary:
        'Gempa bumi melepaskan tekanan kerak bumi sekaligus menuntut bangunan tahan gempa dan sistem peringatan dini tsunami.',
      positive: [
        'Melepaskan akumulasi energi tegangan kerak bumi agar tidak menumpuk terlalu ekstrem di satu titik.',
        'Rekaman gelombang seismik dimanfaatkan ilmuwan untuk memetakan struktur lapisan dalam bumi dan potensi migas.',
      ],
      negative: [
        'Guncangan kuat merobohkan bangunan, memutus jaringan jalan/listrik, serta memicu likuefaksi tanah.',
        'Gempa dangkal di dasar samudra dengan patahan vertikal dapat membangkitkan gelombang tsunami dahsyat.',
      ],
    },
    example3DTitle: 'Model 3D Gelombang Tsunami Megathrust Aceh & Selatan Jawa',
    example3DDescription:
      'Pergeseran dasar laut di zona megathrust yang membangkitkan gelombang tsunami menjalar cepat menuju kawasan pesisir kepulauan.',
    pinPosition: [-8.3, -1.55, 1.5],
    cameraPosition: [-10.5, 2.2, 8.5],
    cameraTarget: [-6.8, -0.8, 0.2],
    accentHex: '#fb7185',
  },
  {
    id: 'pelapukan-abrasi',
    index: 5,
    title: 'Pelapukan Karst & Abrasi Pesisir',
    shortLabel: '5 · Pelapukan & Abrasi',
    force: 'eksogen',
    layerLocation: 'Permukaan Bumi & Zona Pesisir (Atmosfer–Hidrosfer)',
    roleSummary:
      'Merombak, melarutkan, dan mengikis tebing batuan keras akibat reaksi kimia air hujan dan energi hantaman gelombang laut.',
    mechanism:
      'Pelapukan kimiawi (karbonatasi) melarutkan batugamping membentuk topografi karst berlubang dan gua, sementara abrasi oleh gelombang samudra menggerus kaki tebing pantai hingga membentuk ceruk (notch), gua laut, dan tebing curam.',
    indonesiaExamples: [
      'Kawasan Karst Gunungsewu / Gunungkidul (DIY)',
      'Tebing Abrasi Uluwatu & Tanah Lot (Bali)',
      'Karst Maros–Pangkep (Sulawesi Selatan)',
    ],
    impacts: {
      summary:
        'Pelapukan menghasilkan tanah subur dan gua air karst, sementara abrasi mengukir tebing pantai eksotis namun mengancam garis pantai.',
      positive: [
        'Pelapukan batuan induk merupakan tahap awal pembentukan tanah subur serta sungai bawah tanah di kawasan karst.',
        'Bentukan tebing laut dan menara karst seperti Tanah Lot & Maros menjadi destinasi ekowisata unggulan.',
      ],
      negative: [
        'Abrasi terus-menerus mengikis daratan pesisir, merobohkan permukiman pantai, dan merusak tambak warga.',
        'Pelapukan kimia mempercepat kerusakan bangunan batu candi bersejarah serta memicu amblesan (sinkhole) karst.',
      ],
    },
    example3DTitle: 'Model 3D Karst Gunungsewu & Tebing Laut Tanah Lot',
    example3DDescription:
      'Perpaduan bukit kerucut kapur (karst mogote) akibat pelapukan kimia dan batu karang terpisah di pantai Bali akibat abrasi ombak.',
    pinPosition: [3.3, 1.45, 2.2],
    cameraPosition: [5.4, 3.8, 7.8],
    cameraTarget: [3.2, 0.8, 1.2],
    accentHex: '#0ea5e9',
  },
  {
    id: 'ablasi-deflasi',
    index: 6,
    title: 'Erosi Sungai (Ablasi) & Angin (Deflasi)',
    shortLabel: '6 · Ablasi & Deflasi',
    force: 'eksogen',
    layerLocation: 'Permukaan Daratan & Lembah Aliran (Hidrosfer–Atmosfer)',
    roleSummary:
      'Mengikis lereng vulkanik dan dataran kering menjadi ngarai curam (ablasi) serta batuan jamur (deflasi angin).',
    mechanism:
      'Aliran air permukaan yang deras mengangkut material lepas dan menoreh lembah V yang dalam (ablasi). Di wilayah kering/berangin kencang, butiran pasir yang terbawa angin mengikis bagian bawah batuan lunak lebih cepat dibanding puncaknya (deflasi).',
    indonesiaExamples: [
      'Lembah Sungai Bengawan Solo Purba',
      'Ngarai Sungai Serayu & Dataran Tinggi Dieng',
      'Formasi Bukit Jamur Bungah, Gresik (Jawa Timur)',
    ],
    impacts: {
      summary:
        'Erosi menoreh ngarai menakjubkan dan memperluas teras sungai, namun pengikisan berlebih mengurangi kesuburan lapisan tanah atas.',
      positive: [
        'Menghasilkan bentang alam geowisata ikonik seperti lembah ngarai dan Bukit Jamur Bungah di Gresik.',
        'Membuka singkapan lapisan batuan dan fosil purba yang sangat berharga bagi penelitian geologi dan arkeologi.',
      ],
      negative: [
        'Mengikis lapisan humus subur (topsoil) di lahan miring sehingga menurunkan produktivitas pertanian.',
        'Mempercepat pelumpuran waduk di hilir serta memicu tanah longsor dan banjir bandang pada lembah curam.',
      ],
    },
    example3DTitle: 'Model 3D Bukit Jamur Bungah Gresik & Lembah Bengawan Solo',
    example3DDescription:
      'Batu kapur berbentuk cendawan raksasa di Gresik akibat korasi angin berpasir yang berpadu dengan torehan lembah sungai V.',
    pinPosition: [3.9, 2.1, -1.6],
    cameraPosition: [6.4, 4.6, 6.4],
    cameraTarget: [3.8, 1.2, -1.0],
    accentHex: '#38bdf8',
  },
  {
    id: 'sedimentasi-delta',
    index: 7,
    title: 'Sedimentasi Delta, Tombolo & Gumuk Pasir',
    shortLabel: '7 · Sedimentasi Pesisir',
    force: 'eksogen',
    layerLocation: 'Muara Sungai, Pesisir Dangkal & Dataran Pantai',
    roleSummary:
      'Mengendapkan material hasil erosi untuk membentuk daratan baru seperti delta kipas sungai, tombolo, dan gumuk pasir.',
    mechanism:
      'Saat kecepatan aliran sungai, arus pantai, atau angin menurun drastis di muara dan pesisir datar, partikel lumpur dan pasir mengendap membentuk endapan berlapis: Delta di muara sungai, Tombolo penghubung pulau, serta Gumuk Pasir Barchan oleh angin.',
    indonesiaExamples: [
      'Delta Sungai Mahakam (Kalimantan Timur)',
      'Gumuk Pasir Parangkusumo (Bantul, DIY)',
      'Tombolo Pantai Tanjung Setia & Pulau-pulau kecil Maluku',
    ],
    impacts: {
      summary:
        'Sedimentasi menciptakan daratan aluvial baru yang sangat subur di muara sekaligus berpotensi mendangkalkan alur pelayaran.',
      positive: [
        'Menciptakan dataran aluvial dan delta luas yang sangat subur untuk persawahan, tambak udang, dan ekosistem mangrove.',
        'Gumuk pasir pesisir berfungsi sebagai benteng alami penahan gelombang pasang serta laboratorium alam langka.',
      ],
      negative: [
        'Pendangkalan muara sungai dan pelabuhan oleh sedimen berlebih mempertinggi risiko banjir rob dan luapan sungai.',
        'Migrasi bukit pasir (gumuk pasir) yang tidak terkendali dapat menimbun lahan pertanian dan jalan pesisir.',
      ],
    },
    example3DTitle: 'Model 3D Delta Sungai Mahakam & Gumuk Pasir Parangkusumo',
    example3DDescription:
      'Percabangan muara kipas Delta Mahakam berhutan bakau di Kalimantan Timur berdampingan dengan gundukan bulan sabit Gumuk Pasir Parangkusumo.',
    pinPosition: [6.8, 0.55, 0.9],
    cameraPosition: [9.4, 3.8, 7.6],
    cameraTarget: [6.5, 0.3, 0.6],
    accentHex: '#2dd4bf',
  },
];

export const EXPLORER_TOPICS: PhenomenonPoint[] = [
  EARTH_LAYERS_TOPIC,
  ...DIORAMA_PHENOMENA,
];

export const ENDOGEN_VS_EKSOGEN_COMPARISON = [
  {
    aspek: 'Sumber Energi Utama',
    endogen: 'Panas internal bumi (peluruhan radioaktif mantel & konveksi astenosfer).',
    eksogen: 'Energi matahari, gravitasi permukaan, atmosfer (angin), hidrosfer (air/ombak), dan biosfer.',
  },
  {
    aspek: 'Lokasi Kerja',
    endogen: 'Di dalam kerak bumi hingga batas litosfer–astenosfer (kedalaman 0–700 km).',
    eksogen: 'Di permukaan bumi (kontak antara batuan dengan udara, air, suhu, dan makhluk hidup).',
  },
  {
    aspek: 'Sifat & Peran Umum',
    endogen: 'Konstruktif — membangun bentuk muka bumi baru (pegunungan, gunung api, patahan).',
    eksogen: 'Destruktif & Perataan (gradasi) — melapukkan, mengikis, dan mengendapkan material ke cekungan.',
  },
  {
    aspek: 'Kecepatan Proses',
    endogen: 'Sebagian lambat (lipatan/epirogenetik jutaan tahun), sebagian sangat mendadak (seisme & erupsi).',
    eksogen: 'Umumnya bertahap dan terus-menerus mengikuti siklus iklim, arus sungai, gelombang, dan angin.',
  },
];

export const FIELD_SPECIMENS: FieldSpecimen[] = [
  {
    id: 'spec-batu-jamur',
    index: 1,
    title: 'Spesimen Lapangan #1: Batuan Bertangkai Ramping',
    regionHint: 'Kawasan Kering Berangin · Pesisir & Perbukitan Kapur',
    clues: [
      'Bagian dasar tiang batuan jauh lebih tergerus dibanding bagian tudung atasnya.',
      'Ditemukan goresan horizontal halus setinggi 0,3–1,2 meter di atas permukaan tanah.',
      'Di sekitar dasar terdapat akumulasi butiran pasir kuarsa lepas.',
    ],
    options: [
      'Deflasi & Korasi Angin (Tenaga Eksogen)',
      'Intrusi Lakolit Magma (Tenaga Endogen)',
      'Epirogenetik Negatif (Tenaga Endogen)',
      'Sedimentasi Tombolo Marine (Tenaga Eksogen)',
    ],
    correctIndex: 0,
    force: 'eksogen',
    explanation:
      'Batu Jamur (Mushroom Rock) terbentuk akibat deflasi dan korasi angin yang membawa butiran pasir di dekat permukaan tanah, sehingga mengikis lapisan bawah yang lebih lunak lebih cepat daripada lapisan atas.',
    indonesiaExample: 'Bukit Jamur Bungah, Gresik (Jawa Timur)',
  },
  {
    id: 'spec-delta-mahakam',
    index: 2,
    title: 'Spesimen Lapangan #2: Kipas Muara Bercabang',
    regionHint: 'Muara Sungai Besar · Perairan Dangkal Selat Makassar',
    clues: [
      'Aliran sungai utama terpecah menjadi puluhan anak sungai (distributari) menyerupai kipas.',
      'Tersusun atas endapan lumpur halus, lanau, dan pasir berlapis datar.',
      'Garis daratan terus maju menjorok ke arah laut tenang dengan pasang-surut sedang.',
    ],
    options: [
      'Tektonisme Patahan Graben (Tenaga Endogen)',
      'Sedimentasi Fluvial / Delta (Tenaga Eksogen)',
      'Abrasi Gelombang Laut (Tenaga Eksogen)',
      'Vulkanisme Tipe Perisai (Tenaga Endogen)',
    ],
    correctIndex: 1,
    force: 'eksogen',
    explanation:
      'Delta terbentuk melalui sedimentasi fluvial ketika aliran sungai melambat drastis saat bermuara di laut dangkal, sehingga mengendapkan muatan sedimen membentuk daratan bercabang.',
    indonesiaExample: 'Delta Sungai Mahakam, Kalimantan Timur',
  },
  {
    id: 'spec-lipatan-antiklinal',
    index: 3,
    title: 'Spesimen Lapangan #3: Lapisan Sedimen Bergelombang',
    regionHint: 'Jalur Pegunungan Zona Konvergensi Sumatra',
    clues: [
      'Lapisan batuan sedimen yang semula horizontal tampak melengkung teratur naik dan turun.',
      'Punggung lengkungan (puncak) bersebelahan dengan lembah lengkungan tanpa patahan besar.',
      'Sumbu lengkungan memanjang tegak lurus terhadap arah tekanan horizontal lempeng.',
    ],
    options: [
      'Pelapukan Kimiawi Karst (Tenaga Eksogen)',
      'Sedimentasi Aeolis / Gumuk Pasir (Tenaga Eksogen)',
      'Tektonisme Lipatan Antiklinal–Sinklinal (Tenaga Endogen)',
      'Erupsi Eksplosif Kaldera (Tenaga Endogen)',
    ],
    correctIndex: 2,
    force: 'endogen',
    explanation:
      'Tekanan kompresi horizontal yang bekerja lambat pada batuan sedimen plastis menghasilkan lipatan naik (Antiklinal) dan lipatan turun (Sinklinal).',
    indonesiaExample: 'Pegunungan Bukit Barisan (Sumatra) & Zona Kendeng (Jawa)',
  },
  {
    id: 'spec-graben-semangko',
    index: 4,
    title: 'Spesimen Lapangan #4: Lembah Terban Dinding Terjal',
    regionHint: 'Zona Sesar Aktif Sumatra Barat–Aceh',
    clues: [
      'Lapisan batuan identik terputus secara vertikal dengan bidang geser yang tajam.',
      'Blok tengah merosot membentuk lembah memanjang yang diapit dua tebing tinggi.',
      'Sering disertai deretan mata air panas dan aktivitas seisme dangkal.',
    ],
    options: [
      'Tektonisme Patahan Horst–Graben (Tenaga Endogen)',
      'Ablasi Sungai V-Shape (Tenaga Eksogen)',
      'Epirogenetik Positif (Tenaga Endogen)',
      'Sedimentasi Delta (Tenaga Eksogen)',
    ],
    correctIndex: 0,
    force: 'endogen',
    explanation:
      'Batuan kerak yang getas patah ketika terkena gaya tektonik kuat: bagian blok yang amblas disebut Graben (lembah terban), sedangkan blok terangkat di sisinya disebut Horst.',
    indonesiaExample: 'Lembah Semangko (Sesar Besar Sumatra) & Ngarai Sesar Lembang',
  },
  {
    id: 'spec-tombolo-abrasi',
    index: 5,
    title: 'Spesimen Lapangan #5: Jembatan Pasir ke Pulau Karang',
    regionHint: 'Pesisir Selatan Jawa–Bali dengan Pulau Lepas Pantai',
    clues: [
      'Terdapat tebing pantai curam dengan ceruk kikisan ombak di bagian dasar.',
      'Gundukan pasir sempit membentang menghubungkan daratan utama ke pulau karang kecil.',
      'Arah timbunan pasir mengikuti refraksi gelombang laut dan arus sejajar pantai.',
    ],
    options: [
      'Abrasi & Sedimentasi Marine / Tombolo (Tenaga Eksogen)',
      'Intrusi Sill & Dike Magma (Tenaga Endogen)',
      'Seisme Hiposentrum Dalam (Tenaga Endogen)',
      'Pelapukan Biologis Lumut (Tenaga Eksogen)',
    ],
    correctIndex: 0,
    force: 'eksogen',
    explanation:
      'Gelombang laut mengikis tebing pantai (abrasi) sekaligus mengangkut serta mengendapkan pasir di zona bayangan gelombang belakang pulau kecil hingga terbentuk jembatan pasir alami (Tombolo).',
    indonesiaExample: 'Tombolo Pantai Tanjung Setia & Pesisir Selatan Jawa–Maluku',
  },
  {
    id: 'spec-lakolit-strato',
    index: 6,
    title: 'Spesimen Lapangan #6: Kubah Magma & Kerucut Berlapis',
    regionHint: 'Busur Vulkanik Aktif Jawa Tengah–Jawa Timur',
    clues: [
      'Penampang bawah menunjukkan massa magma cembung yang mengangkat lapisan sedimen di atasnya.',
      'Terdapat penyusupan magma tipis sejajar perlapisan batuan (sill) dan memotong vertikal (gang).',
      'Bagian puncak berupa kerucut curam hasil selang-seling aliran lava kental dan abu piroklastik.',
    ],
    options: [
      'Deflasi Angin & Gumuk Pasir Barchan (Tenaga Eksogen)',
      'Vulkanisme Intrusi Lakolit & Gunung Strato (Tenaga Endogen)',
      'Epirogenetik Negatif Penurunan Pantai (Tenaga Endogen)',
      'Pelapukan Mekanik Perubahan Suhu (Tenaga Eksogen)',
    ],
    correctIndex: 1,
    force: 'endogen',
    explanation:
      'Intrusi Lakolit terjadi saat magma mendesak lapisan di atasnya membentuk kubah cembung di bawah permukaan, sedangkan erupsi berulang magma kental bersilika tinggi membangun gunung api Strato.',
    indonesiaExample: 'Gunung Merapi (DIY/Jateng) & Gunung Semeru (Jawa Timur)',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    topic: 'Endogen vs Eksogen',
    question:
      'Manakah pasangan pernyataan yang paling tepat membedakan peran Tenaga Endogen dan Tenaga Eksogen dalam membentuk relief Kepulauan Indonesia?',
    options: [
      'Endogen bersifat meratakan dataran dengan erosi, sedangkan eksogen mengangkat pegunungan lipatan.',
      'Endogen bersumber dari panas internal bumi yang bersifat membangun relief, sedangkan eksogen bersumber dari energi luar (matahari/air/angin) yang mengikis dan mengendapkan.',
      'Endogen hanya bekerja di dasar samudra dalam, sedangkan eksogen hanya bekerja di puncak gunung api.',
      'Keduanya sama-sama digerakkan oleh pasang-surut bulan dan arus angin muson.',
    ],
    correctIndex: 1,
    explanation:
      'Tenaga Endogen (tektonisme, vulkanisme, seisme) digerakkan energi internal bumi untuk membangun relief, sedangkan Tenaga Eksogen (pelapukan, erosi, sedimentasi) merombak dan meratakan permukaan.',
  },
  {
    id: 'q2',
    number: 2,
    topic: 'Tektonisme Lipatan & Patahan',
    question:
      'Jika gaya tektonik horizontal menekan lapisan batuan sedimen yang sangat plastis dalam waktu lambat, bentukan yang dihasilkan adalah … sedangkan pada batuan getas dengan tekanan cepat akan terbentuk …',
    options: [
      'Horst–Graben; Delta Fluvial',
      'Antiklinal–Sinklinal; Patahan Horst–Graben',
      'Epirogenetik Negatif; Gumuk Pasir',
      'Kaldera Strato; Intrusi Sill',
    ],
    correctIndex: 1,
    explanation:
      'Batuan plastis yang tertekan lambat akan terlipat menjadi Antiklinal (puncak) dan Sinklinal (lembah), sedangkan batuan keras/getas akan patah membentuk blok terangkat (Horst) dan blok amblas (Graben).',
  },
  {
    id: 'q3',
    number: 3,
    topic: 'Gerak Epirogenetik',
    question:
      'Pengamatan di pesisir sebuah pulau menunjukkan garis pantai bergeser jauh ke arah laut sehingga dataran pantai tampak terangkat lebih tinggi dari permukaan air laut. Fenomena ini menunjukkan:',
    options: [
      'Epirogenetik positif (daratan naik secara perlahan meliputi wilayah luas)',
      'Epirogenetik negatif (daratan turun sehingga air laut seolah naik)',
      'Abrasi gelombang badai yang sangat kuat',
      'Subduksi lokal akibat gunung api perisai',
    ],
    correctIndex: 0,
    explanation:
      'Pada Epirogenetik Positif, daratan bergerak naik perlahan (seolah-olah permukaan laut turun) seperti terumbu karang terangkat di Pulau Buton dan Timor.',
  },
  {
    id: 'q4',
    number: 4,
    topic: 'Vulkanisme Intrusi & Ekstrusi',
    question:
      'Mengapa sebagian besar gunung api di Indonesia berbentuk kerucut curam (Strato) seperti Gunung Merapi dan Semeru, bukan landai lebar seperti Gunung Api Perisai di Hawaii?',
    options: [
      'Karena magma zona subduksi kaya silika (SiO₂) sehingga sangat kental, menjebak gas bertekanan tinggi, dan menghasilkan erupsi eksplosif-efusif bergantian.',
      'Karena magma di Indonesia selalu membeku menjadi sill di bawah permukaan laut.',
      'Karena curah hujan tropis langsung membentuk lereng gunung yang curam dalam hitungan hari.',
      'Karena gunung strato terbentuk dari pengendapan pasir oleh angin muson timur.',
    ],
    correctIndex: 0,
    explanation:
      'Magma di zona subduksi Indonesia bersifat intermediet–asam (kandungan silika tinggi, viskositas tinggi) sehingga aliran lava pendek dan sering disertai letusan piroklastik, membentuk kerucut berlapis (Strato).',
  },
  {
    id: 'q5',
    number: 5,
    topic: 'Vulkanisme Intrusi',
    question:
      'Magma yang menyusup di antara dua lapisan batuan sedimen hingga melengkungkan lapisan di atasnya menjadi kubah cembung tanpa mencapai permukaan disebut:',
    options: ['Sill (Keping Intrusi)', 'Lakolit', 'Dike (Gang)', 'Diatrema'],
    correctIndex: 1,
    explanation:
      'Lakolit adalah intrusi magma yang mendesak lapisan atas hingga melengkung cembung, berbeda dengan Sill yang menyusup datar sejajar perlapisan batuan.',
  },
  {
    id: 'q6',
    number: 6,
    topic: 'Seisme & Seismogram',
    question:
      'Dua stasiun seismograf mencatat gempa tektonik dengan magnitudo yang sama (Mw 6,8). Stasiun A mencatat selisih waktu tiba gelombang S–P lebih singkat dengan guncangan permukaan sangat merusak dibanding Stasiun B. Kondisi gempa yang dialami Stasiun A kemungkinan besar adalah:',
    options: [
      'Berjarak lebih jauh dari Episentrum dan memiliki Hiposentrum sangat dalam (>250 km)',
      'Berjarak lebih dekat ke Episentrum dan berasal dari Hiposentrum dangkal (<60 km)',
      'Disebabkan oleh sedimentasi delta di muara sungai',
      'Tidak memiliki gelombang P karena hanya gelombang permukaan yang merambat',
    ],
    correctIndex: 1,
    explanation:
      'Selisih waktu S–P yang singkat menandakan jarak stasiun dekat dengan Episentrum, dan Hiposentrum dangkal menghasilkan amplitudo getaran permukaan yang jauh lebih besar dan merusak.',
  },
  {
    id: 'q7',
    number: 7,
    topic: 'Pelapukan & Erosi',
    question:
      'Manakah pencocokan yang TEPAT antara agen erosi, prosesnya, dan bentang alam yang dihasilkannya di Indonesia?',
    options: [
      'Abrasi (air sungai) → Gumuk Pasir Parangkusumo',
      'Deflasi (angin pembawa pasir) → Batu Jamur & pengikisan kaki batuan',
      'Ablasi (gelombang laut) → Lembah Ngarai Sianok',
      'Pelapukan Mekanik → Delta Sungai Mahakam',
    ],
    correctIndex: 1,
    explanation:
      'Deflasi/korasi angin mengikis bagian bawah batuan hingga membentuk Batu Jamur; Ablasi adalah erosi air mengalir (Ngarai Sianok); Abrasi adalah erosi gelombang laut (tebing Uluwatu).',
  },
  {
    id: 'q8',
    number: 8,
    topic: 'Sedimentasi Pesisir & Darat',
    question:
      'Gumuk Pasir Barchan di Parangkusumo (Yogyakarta) merupakan fenomena langka di iklim tropis basah Indonesia. Proses eksogen utama pembentuknya adalah:',
    options: [
      'Sedimentasi Aeolis — material vulkanik Merapi yang dibawa Sungai Opak lalu diendapkan gelombang dan dibentuk ulang oleh angin tenggara yang konsisten.',
      'Sedimentasi Fluvial — pengendapan lumpur sungai langsung di tengah gunung api.',
      'Tektonisme Horst — terangkatnya dasar laut akibat gempa megathrust.',
      'Pelapukan Kimiawi — pelarutan batugamping menjadi bukit kapur.',
    ],
    correctIndex: 0,
    explanation:
      'Pasir vulkanik dari Merapi terbawa Sungai Opak ke pantai selatan, lalu angin tenggara yang kuat mengangkut dan mengendapkan pasir tersebut menjadi Gumuk Pasir Barchan (sedimentasi aeolis).',
  },
];

export const TEACHER_KIT_DATA: TeacherSectionData = {
  analisisMateri: {
    identitas:
      'Mata Pelajaran Geografi Fase E/F (SMA Kelas X/XI) · Topik: Dinamika Litosfer dan Dampaknya Terhadap Kehidupan (Tenaga Endogen & Tenaga Eksogen dalam Konteks Kepulauan Indonesia).',
    capaianPembelajaran: [
      'Membedakan sumber energi, lokasi kerja, dan peran konstruktif vs destruktif/gradasi antara Tenaga Endogen dan Tenaga Eksogen pada penampang bumi 3D.',
      'Menganalisis hubungan sebab-akibat variabel fisis dalam Tektonisme (lipatan, patahan, epirogenetik), Vulkanisme (intrusi & tipe erupsi), Seisme (hiposentrum–episentrum & seismogram), Pelapukan/Erosi, serta Sedimentasi.',
      'Mengidentifikasi bentang alam nyata Indonesia (Bukit Barisan, Sesar Semangko, Merapi, Megathrust Selatan Jawa, Karst Gunungkidul, Ngarai Sianok, Delta Mahakam, Parangkusumo) berdasarkan ciri morfologi 3D.',
    ],
    perbandingan: ENDOGEN_VS_EKSOGEN_COMPARISON,
    petaKonsep: [
      {
        cabang: 'Tenaga Endogen · Tektonisme',
        subkonsep: 'Lipatan (Antiklinal–Sinklinal), Patahan (Horst–Graben), Epirogenetik (+/-)',
        contohIndonesia: 'Pegunungan Bukit Barisan, Sesar Semangko, Pulau Buton terangkat',
      },
      {
        cabang: 'Tenaga Endogen · Vulkanisme',
        subkonsep: 'Intrusi (Batolit, Lakolit, Sill, Dike) & Ekstrusi (Strato vs Perisai)',
        contohIndonesia: 'Gunung Merapi, Semeru, Kaldera Toba',
      },
      {
        cabang: 'Tenaga Endogen · Seisme',
        subkonsep: 'Hiposentrum, Episentrum, Gelombang P & S, Seismogram real-time',
        contohIndonesia: 'Zona Megathrust Selatan Jawa–Sumatra, Sesar Palu–Koro',
      },
      {
        cabang: 'Tenaga Eksogen · Pelapukan & Erosi',
        subkonsep: 'Pelapukan Fisik/Kimia/Biologi, Ablasi (Sungai), Abrasi (Laut), Deflasi (Angin)',
        contohIndonesia: 'Karst Gunungkidul, Tebing Uluwatu, Ngarai Sianok, Batu Jamur Gresik',
      },
      {
        cabang: 'Tenaga Eksogen · Sedimentasi',
        subkonsep: 'Delta (Fluvial), Tombolo (Marine), Gumuk Pasir Barchan (Aeolis)',
        contohIndonesia: 'Delta Mahakam, Tombolo Pesisir Selatan, Gumuk Pasir Parangkusumo',
      },
    ],
  },
  alurPembelajaran: [
    {
      tahap: '1. Orientasi & Aktivasi Spasial',
      durasi: '10 Menit',
      aktivitasSiswa:
        'Memutar diorama Penjelajah Penampang Bumi 3D (360°) untuk mengamati hubungan zona subduksi, kerak benua, dan permukaan kepulauan Indonesia.',
      peranGuru:
        'Memantik pertanyaan pemantik: mengapa Indonesia memiliki gunung api aktif sekaligus delta luas dan karst?',
      fiturApp: 'Layar Judul & Mode Penjelajah Penampang Bumi 3D',
    },
    {
      tahap: '2. Eksplorasi 7 Titik Fenomena',
      durasi: '15 Menit',
      aktivitasSiswa:
        'Mengklik 7 pin fenomena (4 Endogen, 3 Eksogen), mencatat perbedaan kedalaman lokasi kerja, mekanisme, dan contoh nyata di Indonesia.',
      peranGuru:
        'Memandu diskusi perbandingan Endogen vs Eksogen melalui panel matriks perbandingan.',
      fiturApp: '7 Pin Interaktif 3D + Panel Bandingkan Endogen vs Eksogen',
    },
    {
      tahap: '3. Eksperimen Laboratorium Simulasi 3D',
      durasi: '25 Menit',
      aktivitasSiswa:
        'Menguji hipotesis dengan mengubah variabel nyata: plastisitas batuan pada lipatan/patahan, % silika & tekanan magma pada erupsi strato vs perisai, kedalaman hiposentrum pada seismogram, serta intensitas ablasi/abrasi/deflasi dan sedimentasi.',
      peranGuru:
        'Memberi tantangan eksperimen terarah (mis. membandingkan seismogram gempa dangkal vs dalam).',
      fiturApp: 'Laboratorium Simulasi 3D + Grafik Seismogram Real-Time',
    },
    {
      tahap: '4. Misi Identifikasi Lapangan 3D',
      durasi: '15 Menit',
      aktivitasSiswa:
        'Menginspeksi 6 spesimen bentang alam 3D dari segala sudut, menganalisis petunjuk lapangan, dan menentukan proses pembentukannya.',
      peranGuru:
        'Memantau skor penguasaan dan mendiskusikan miskonsepsi yang muncul dari umpan balik instan.',
      fiturApp: 'Mode Misi Identifikasi Lapangan (6 Spesimen 3D)',
    },
    {
      tahap: '5. Evaluasi Akhir & Refleksi',
      durasi: '15 Menit',
      aktivitasSiswa:
        'Menyelesaikan kuis evaluasi 8 butir, meninjau pembahasan formatif setiap nomor, serta mengevaluasi ringkasan pencapaian.',
      peranGuru:
        'Merefleksikan keterkaitan mitigasi bencana geologi di Indonesia dengan pemahaman proses endogen–eksogen.',
      fiturApp: 'Kuis Evaluasi 8 Butir + Ringkasan Penguasaan',
    },
  ],
  storyboard: [
    {
      frame: 'Frame 01',
      layar: 'Title Screen (Layar Pembuka)',
      visual3D:
        'Kamera mengorbit perlahan di atas diorama penampang Kepulauan Indonesia 3D dengan samudra berkilau, magma astenosfer berpendar, dan kepulan kawah vulkanik.',
      interaksiAudio:
        'Tombol utama "Mulai Eksplorasi" (Enter/Spasi), tombol cepat mode, tombol Perangkat Guru, dan audio chime saat masuk.',
    },
    {
      frame: 'Frame 02',
      layar: 'Penjelajah Penampang Bumi 3D',
      visual3D:
        'Blok penampang litosfer–astenosfer penuh dengan 7 pin fenomena (4 Endogen amber/merah, 3 Eksogen sian/toska) yang dapat diklik, diputar 360°, dan diperbesar.',
      interaksiAudio:
        'Klik pin menggerakkan kamera dengan redaman halus (damping), memunculkan kartu mekanisme + contoh Indonesia + matriks Endogen vs Eksogen.',
    },
    {
      frame: 'Frame 03',
      layar: 'Laboratorium Simulasi 3D — Tektonisme & Vulkanisme',
      visual3D:
        'Model 3D berlapis sedimen yang melengkung (Antiklinal–Sinklinal), patah (Horst–Graben), atau bergerak vertikal (Epirogenetik +/-), serta penampang gunung api dengan Lakolit, Sill, dan partikel erupsi Strato/Perisai.',
      interaksiAudio:
        'Slider variabel nyata (MPa, Plastisitas, % SiO2) + tombol Picu Erupsi dengan gemuruh audio prosedural & getar kamera.',
    },
    {
      frame: 'Frame 04',
      layar: 'Laboratorium Simulasi 3D — Seisme, Erosi & Sedimentasi',
      visual3D:
        'Blok gempa dengan titik Hiposentrum bergerak, proyeksi ke Episentrum, cincin gelombang 3D P & S, serta simulasi 3D Ablasi, Abrasi, Deflasi (Batu Jamur), Delta, Tombolo, dan Gumuk Pasir.',
      interaksiAudio:
        'Grafik Seismogram 2D real-time sinkron dengan tombol Picu Gempa + audio getaran P/S berskala magnitudo.',
    },
    {
      frame: 'Frame 05',
      layar: 'Misi Identifikasi Lapangan 3D & Evaluasi 8 Butir',
      visual3D:
        'Pedestal spesimen 3D interaktif yang menampilkan 6 bentang alam Indonesia satu per satu untuk diinspeksi 360°, diikuti evaluasi akhir 8 butir.',
      interaksiAudio:
        'Umpan balik formatif instan dengan efek suara benar/salah prosedural dan layar Ringkasan Kemenangan/Penguasaan.',
    },
    {
      frame: 'Frame 06',
      layar: 'Perangkat Guru & Prompt Sempurna',
      visual3D:
        'Overlay modal profesional tanpa mengganggu state simulasi di balik layar.',
      interaksiAudio:
        '4 tab terstruktur (Analisis Materi, Alur Pembelajaran, Storyboard, Prompt Sempurna) dengan tombol salin 1-klik.',
    },
  ],
  promptSempurna: `Rancang dan bangun aplikasi pembelajaran interaktif berbasis web 3D (Three.js + React + TypeScript + Tailwind CSS) bertema "GeoNusantara 3D — Laboratorium Geodinamika Kepulauan Indonesia" yang memadukan kedelapan komponen rancangan berikut secara utuh:

1. IDENTITAS & SHELL GIM 3D FULL-VIEWPORT:
- Gunakan cangkang gim layar penuh (Title Screen -> Mode Bermain -> Ringkasan Kemenangan/Evaluasi) dengan latar belakang diorama 3D berputar halus di Title Screen, judul SVG kustom, CTA "Mulai Eksplorasi" (Enter/Spasi), serta HUD periferal rendah oklusi (kontrol terkonsolidasi pada Bottom Dock yang dapat dilipat dengan tombol/shortcut H agar >=85% viewport 3D tetap terbuka).

2. ANALISIS MATERI & FOKUS KURIKULUM INDONESIA:
- Bahas perbandingan mendalam Tenaga Endogen (konstruktif, energi panas internal bumi, kedalaman kerak–astenosfer) vs Tenaga Eksogen (destruktif/gradasi, energi surya/atmosfer/hidrosfer, bekerja di permukaan) beserta contoh autentik bentang alam Indonesia.

3. MODE 1 — PENJELAJAH PENAMPANG BUMI 3D (7 TITIK FENOMENA):
- Sajikan diorama penampang kepulauan Indonesia 3D yang dapat diputar 360°, diperbesar (zoom), dan diklik pada 7 titik fenomena: (1) Subduksi & Lipatan Bukit Barisan, (2) Patahan Horst–Graben Sesar Semangko, (3) Vulkanisme & Intrusi Merapi, (4) Seisme Megathrust Selatan Jawa, (5) Pelapukan Karst Gunungkidul & Abrasi Uluwatu, (6) Ablasi Ngarai Sianok & Deflasi Batu Jamur, serta (7) Sedimentasi Delta Mahakam & Gumuk Pasir Parangkusumo.
- Lengkapi dengan kamera damping halus saat pin dipilih serta tabel perbandingan cepat Endogen vs Eksogen.

4. MODE 2 — LABORATORIUM SIMULASI 3D DENGAN VARIABEL NYATA:
- Tektonisme: Lipatan (Antiklinal–Sinklinal) dengan slider gaya tekan & plastisitas; Patahan (Horst–Graben); serta Epirogenetik Positif (daratan naik) & Negatif (daratan turun) terhadap muka laut.
- Vulkanisme: Penampang intrusi (Lakolit cembung, Sill sejajar, Dike, Batolit) dan pemicu Erupsi gunung api tipe Strato (magma kental % SiO2 tinggi, eksplosif) vs Perisai (magma encer, efusif melebar).
- Seisme: Slider kedalaman Hiposentrum (10–300 km) & Magnitudo (4.0–8.5 Mw), penanda Episentrum, propagasi gelombang 3D P/S, getaran permukaan, dan grafik Seismogram real-time.
- Pelapukan & Erosi: Simulasi 3D interaktif Ablasi (torehan lembah sungai), Abrasi (ceruk tebing pantai), Deflasi (pembentukan Batu Jamur oleh pasir angin), dan Pelapukan fisik/kimia.
- Sedimentasi: Simulasi 3D Delta Fluvial bercabang, Tombolo Marine penghubung pulau, dan Gumuk Pasir Barchan Aeolis.

5. MODE 3 — MISI IDENTIFIKASI LAPANGAN 3D (6 SPESIMEN) & KUIS EVALUASI (8 BUTIR):
- Tantangan inspeksi 360° pada 6 model spesimen bentang alam Indonesia dengan petunjuk lapangan, pilihan ganda, dan umpan balik formatif instan.
- Dilanjutkan dengan Kuis Evaluasi Akhir 8 butir lengkap dengan pembahasan instan dan layar Ringkasan Skor Penguasaan.

6. DESAIN VISUAL PBR, TEKSTUR PROSEDURAL & EFEK AUDIO PROSEDURAL:
- Gunakan pencahayaan 3-titik hangat/dingin dengan RoomEnvironment PMREM, tekstur kanvas prosedural untuk lapisan stratigrafi/batuan/pasir/magma, model komposit multi-komponen, dan sintesis Web Audio API prosedural (suara klik, chime pin, gemuruh erupsi, tremor gempa, dan umpan balik benar/salah) dengan tombol bisu (Mute).

7. ALUR PEMBELAJARAN SISTEMATIS & PAPAN CERITA (STORYBOARD):
- Integrasikan progres pembelajaran bertahap mulai dari Orientasi Spasial -> Eksplorasi 7 Fenomena -> Eksperimen Lab Variabel -> Misi Lapangan -> Evaluasi Akhir.

8. PERANGKAT GURU TERPADU DI BILAH ATAS:
- Sediakan tombol "Perangkat Guru" di bilah atas yang membuka modal berisi tab Analisis Materi, Alur Pembelajaran Sistematis, Papan Cerita (Storyboard), dan Prompt Sempurna dengan tombol Salin 1-klik.`,
};
