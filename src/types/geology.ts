export type AppScreen = 'title' | 'playing';

export type GameMode = 'explorer' | 'simulation' | 'mission';

export type ExplorerView = 'diorama' | 'process' | 'example';

export type ForceCategory = 'endogen' | 'eksogen' | 'struktur';

export interface PhenomenonImpacts {
  summary: string;
  positive: string[];
  negative: string[];
}

export interface PhenomenonPoint {
  id: string;
  index: number;
  title: string;
  shortLabel: string;
  force: ForceCategory;
  layerLocation: string;
  roleSummary: string;
  mechanism: string;
  indonesiaExamples: string[];
  impacts: PhenomenonImpacts;
  example3DTitle: string;
  example3DDescription: string;
  pinPosition: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  accentHex: string;
}

export type SimCategory =
  | 'tektonisme'
  | 'vulkanisme'
  | 'seisme'
  | 'pelapukan_erosi'
  | 'sedimentasi';

export type TektonismeSubMode = 'lipatan' | 'patahan' | 'epirogenetik';
export type VulkanismeSubMode = 'intrusi' | 'strato' | 'perisai';
export type PelapukanErosiSubMode = 'ablasi' | 'abrasi' | 'deflasi' | 'pelapukan';
export type SedimentasiSubMode = 'delta' | 'tombolo' | 'gumuk_pasir';

export interface SimulationState {
  category: SimCategory;
  // Tektonisme
  tektonismeSubMode: TektonismeSubMode;
  tectonicForce: number; // 0..100
  rockPlasticity: number; // 0..100
  epiroDirection: 'positif' | 'negatif';
  // Vulkanisme
  vulkanismeSubMode: VulkanismeSubMode;
  magmaPressure: number; // 0..100 MPa
  silicaViscosity: number; // 20..90 % SiO2
  intrusionDepth: number; // 10..90
  eruptionTriggerCount: number;
  // Seisme
  hypocenterDepth: number; // 10..300 km
  magnitudeMw: number; // 4.0..8.5
  faultType: 'naik' | 'geser' | 'turun';
  quakeTriggerCount: number;
  // Pelapukan & Erosi
  erosionSubMode: PelapukanErosiSubMode;
  agentIntensity: number; // 0..100
  erosionDuration: number; // 0..100 (thousand years)
  // Sedimentasi
  sedimentSubMode: SedimentasiSubMode;
  sedimentSupply: number; // 0..100
  transportEnergy: number; // 0..100
  depositionTime: number; // 0..100
}

export interface ProjectedPin {
  id: string;
  x: number;
  y: number;
  visible: boolean;
  distance: number;
}

export interface FieldSpecimen {
  id: string;
  index: number;
  title: string;
  regionHint: string;
  clues: string[];
  options: string[];
  correctIndex: number;
  force: ForceCategory;
  explanation: string;
  indonesiaExample: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type MissionStage = 'field' | 'quiz' | 'summary';

export interface TeacherSectionData {
  analisisMateri: {
    identitas: string;
    capaianPembelajaran: string[];
    perbandingan: Array<{
      aspek: string;
      endogen: string;
      eksogen: string;
    }>;
    petaKonsep: Array<{
      cabang: string;
      subkonsep: string;
      contohIndonesia: string;
    }>;
  };
  alurPembelajaran: Array<{
    tahap: string;
    durasi: string;
    aktivitasSiswa: string;
    peranGuru: string;
    fiturApp: string;
  }>;
  storyboard: Array<{
    frame: string;
    layar: string;
    visual3D: string;
    interaksiAudio: string;
  }>;
  promptSempurna: string;
}
