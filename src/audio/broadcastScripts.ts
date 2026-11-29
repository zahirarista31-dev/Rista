import {
  FieldSpecimen,
  PhenomenonPoint,
  QuizQuestion,
  SimulationState,
} from '../types/geology';

export const BROADCASTER_STYLE =
  'Penyiar dokumenter geografi dan berita televisi perempuan Indonesia yang hangat, jernih, artikulatif, berwibawa, dengan tempo sedang dan intonasi alami.';

export const TITLE_INTRO_SCRIPT =
  'Selamat datang di GeoNusantara Tiga Dimensi, Laboratorium Geodinamika Kepulauan Indonesia. Mari jelajahi bagaimana tenaga endogen dari dalam perut bumi dan tenaga eksogen di permukaan bersama-sama membentuk bentang alam Nusantara.';

export function buildPhenomenonBroadcast(p: PhenomenonPoint): string {
  const examples = p.indonesiaExamples.slice(0, 2).join(', serta ');
  if (p.force === 'struktur') {
    return `Pengantar struktur bumi: ${p.title}. ${p.roleSummary} ${p.mechanism} Dampak utamanya: ${p.impacts.summary} Contoh nyatanya di Indonesia antara lain ${examples}.`;
  }
  const forceLabel = p.force === 'endogen' ? 'Tenaga Endogen' : 'Tenaga Eksogen';
  return `Titik fenomena ke-${p.index}: ${p.title}. Fenomena ini digerakkan oleh ${forceLabel} pada ${p.layerLocation}. ${p.roleSummary} ${p.mechanism} Dampaknya bagi kehidupan: ${p.impacts.summary} Contoh nyatanya di Indonesia antara lain ${examples}.`;
}

export function buildSimulationBroadcast(s: SimulationState): string {
  switch (s.category) {
    case 'tektonisme': {
      if (s.tektonismeSubMode === 'lipatan') {
        return `Simulasi Tektonisme Lipatan. Dengan gaya tekan ${s.tectonicForce} megapascal dan plastisitas batuan ${s.rockPlasticity} persen, lapisan sedimen lentur terlipat membentuk punggung antiklinal dan lembah sinklinal, seperti Pegunungan Bukit Barisan di Sumatra.`;
      }
      if (s.tektonismeSubMode === 'patahan') {
        return `Simulasi Tektonisme Patahan Horst dan Graben. Ketika gaya tektonik ${s.tectonicForce} megapascal melampaui batas elastis batuan keras, kerak bumi retak membentuk blok naik atau horst dan lembah terban atau graben, seperti Sesar Semangko di Sumatra.`;
      }
      return `Simulasi Gerak Epirogenetik ${s.epiroDirection === 'positif' ? 'Positif, di mana daratan terangkat perlahan sehingga garis pantai bergeser ke arah laut' : 'Negatif, di mana daratan turun perlahan sehingga air laut menggenangi wilayah pesisir'}.`;
    }
    case 'vulkanisme': {
      if (s.vulkanismeSubMode === 'intrusi') {
        return `Simulasi Intrusi Magma. Dengan tekanan gas ${s.magmaPressure} megapascal, magma menyusup ke dalam lapisan kerak membentuk batolit di dasar, sill yang sejajar perlapisan, gang vertikal, dan kubah lakolit yang mengangkat batuan di atasnya.`;
      }
      if (s.vulkanismeSubMode === 'strato') {
        return `Simulasi Gunung Api Strato. Kadar silika ${s.silicaViscosity} persen membuat magma bersifat kental dan menjebak gas bertekanan ${s.magmaPressure} megapascal, sehingga letusannya cenderung eksplosif dan membangun kerucut curam berlapis seperti Gunung Merapi.`;
      }
      return `Simulasi Gunung Api Perisai. Magma yang encer dengan kadar silika rendah mengalir melebar secara efusif saat erupsi, membentuk lereng landai yang luas.`;
    }
    case 'seisme':
      return `Simulasi Seisme. Sumber gempa atau hiposentrum berada pada kedalaman ${s.hypocenterDepth} kilometer dengan kekuatan ${s.magnitudeMw.toFixed(1)} magnitudo momen. Gelombang primer P dan gelombang sekunder S merambat menuju episentrum di permukaan dan terekam pada seismogram real-time.`;
    case 'pelapukan_erosi': {
      const mapLabel: Record<string, string> = {
        ablasi: 'Ablasi aliran sungai yang menoreh lembah curam seperti Ngarai Sianok',
        abrasi: 'Abrasi gelombang laut yang mengikis kaki tebing pesisir hingga membentuk ceruk pantai',
        deflasi: 'Deflasi angin pembawa butiran pasir yang mengikis bagian bawah batuan menjadi Batu Jamur',
        pelapukan: 'Pelapukan fisik, kimiawi, dan biologis yang memecah serta melarutkan batuan di permukaan bumi',
      };
      return `Simulasi ${mapLabel[s.erosionSubMode]}, dengan intensitas agen ${s.agentIntensity} persen selama ${s.erosionDuration} ribu tahun.`;
    }
    case 'sedimentasi': {
      const mapSed: Record<string, string> = {
        delta: 'Sedimentasi Fluvial membentuk Delta muara sungai bercabang seperti Delta Mahakam',
        tombolo: 'Sedimentasi Marine membentuk jembatan pasir Tombolo yang menghubungkan daratan utama dengan pulau lepas pantai',
        gumuk_pasir: 'Sedimentasi Aeolis membentuk Gumuk Pasir Barchan oleh tiupan angin seperti di Parangkusumo Yogyakarta',
      };
      return `Simulasi ${mapSed[s.sedimentSubMode]}, dengan suplai sedimen ${s.sedimentSupply} persen dan energi pengangkutan ${s.transportEnergy} persen.`;
    }
  }
}

export function buildSpecimenBroadcast(sp: FieldSpecimen): string {
  return `${sp.title}, di kawasan ${sp.regionHint}. Petunjuk lapangan: ${sp.clues.join(' ')} Amati model tiga dimensi dari segala sudut untuk menentukan proses pembentuknya.`;
}

export function buildQuizBroadcast(q: QuizQuestion): string {
  return `Pertanyaan evaluasi nomor ${q.number}, topik ${q.topic}. ${q.question}`;
}
