export type Language = 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';

export type NavSection =
  | 'overview'
  | 'computers'
  | 'hardware'
  | 'motherboard'
  | 'virtual-lab'
  | 'software'
  | 'troubleshooting'
  | 'assistant'
  | 'manuals'
  | 'workshops'
  | 'academy'
  | 'search'
  | 'about';

export interface BiText {
  ar: string;
  en: string;
}

export interface VerifiedPhoto {
  /** Direct Wikimedia Commons Special:FilePath URL of a verified real photograph */
  url?: string;
  /** Original Wikimedia Commons File page for transparent source attribution */
  sourceUrl?: string;
  /** Exact filename or source label */
  sourceLabel?: string;
  /** Honest bilingual caption explaining exact photographed hardware */
  caption: BiText;
  /** Whether a verified model-accurate photograph exists */
  available: boolean;
  /** Clear explanation shown if a verified real photo is unavailable */
  unavailableReason?: BiText;
  /** Notice if photo represents the hardware class rather than a specific laptop/OEM board */
  generalClassNotice?: BiText;
}

export interface SpecRow {
  label: BiText;
  value: string;
}

export interface ComputerTypeEntry {
  id: string;
  name: BiText;
  category: 'personal' | 'enterprise' | 'specialized';
  summary: BiText;
  photo: VerifiedPhoto;
  internalStructure: BiText[];
  specs: SpecRow[];
  howItWorks: BiText;
  pros: BiText[];
  cons: BiText[];
  commonFailures: BiText[];
  maintenanceAndRepair: BiText[];
  comparisonNote: BiText;
}

export interface PartLabel {
  name: BiText;
  function: BiText;
}

export interface HardwareEntry {
  id: string;
  name: BiText;
  category: 'core' | 'storage' | 'power-cooling' | 'expansion-io' | 'laptop';
  summary: BiText;
  photo: VerifiedPhoto;
  diagramNote?: BiText;
  structure: BiText;
  parts: PartLabel[];
  howItWorksElectronically: BiText;
  communication: BiText;
  specs: SpecRow[];
  commonFailures: BiText[];
  symptoms: BiText[];
  testingProcedure: BiText[];
  toolsRequired: BiText[];
  repairSteps: BiText[];
  preventiveMaintenance: BiText[];
  safetyWarning?: BiText;
}

export interface SoftwareEntry {
  id: string;
  name: BiText;
  category: 'os' | 'firmware' | 'storage-fs' | 'security-recovery' | 'virtualization';
  summary: BiText;
  installation: BiText[];
  configuration: BiText[];
  optimization: BiText[];
  updatingAndMaintenance: BiText[];
  troubleshooting: BiText[];
  commands?: { label: string; cmd: string; note: BiText }[];
  specs: SpecRow[];
}

export interface TroubleshootingEntry {
  id: string;
  type: 'hardware' | 'software';
  title: BiText;
  errorCodes?: string[];
  description: BiText;
  possibleCauses: BiText[];
  symptoms: BiText[];
  differentialDiagnosis: BiText;
  toolsRequired: BiText[];
  steps: BiText[];
  isolatingDefectivePart: BiText;
  repairProcedure: BiText;
  verification: BiText;
  prevention: BiText;
  safetyWarning?: BiText;
}

export interface WorkshopEntry {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  title: BiText;
  durationMinutes: number;
  photo?: VerifiedPhoto;
  tools: BiText[];
  safetyPrecautions: BiText[];
  steps: BiText[];
  expectedResult: BiText;
}

export interface ServiceManualRef {
  id: string;
  brand: 'Dell' | 'HP' | 'Lenovo' | 'ASUS' | 'Acer' | 'Apple' | 'iFixit';
  docType: 'Hardware Maintenance Manual' | 'Service Guide' | 'Repair Teardown' | 'Official Support Portal';
  title: BiText;
  modelScope: string;
  description: BiText;
  url: string;
  legalNote: BiText;
  topics: BiText[];
}

export interface QuizQuestion {
  id: string;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface LearningLevel {
  id: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  title: BiText;
  subtitle: BiText;
  description: BiText;
  modules: BiText[];
  relatedWorkshopIds: string[];
  quiz: QuizQuestion[];
}

export interface CustomArticle {
  id: string;
  section: 'computers' | 'hardware' | 'software' | 'troubleshooting' | 'manuals' | 'workshops';
  category: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  bodyAr?: string;
  bodyEn?: string;
  safetyNote?: string;
  imageUrl?: string;
  imageCaption?: string;
  sourceRef?: string;
  published: boolean;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CertificateRecord {
  id: string;
  certCode: string;
  learnerName: string;
  levelId: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  scorePercent: number;
  issuedAt: string;
}

export interface DiagnosticLogRecord {
  id: string;
  deviceType: string;
  brand: string;
  model?: string;
  os?: string;
  category: string;
  summary: string;
  createdAt: string;
}
