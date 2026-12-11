import heroLineupImg from '../assets/images/iphone_hero_lineup_1797013180545.jpg';
import proTitaniumImg from '../assets/images/iphone_pro_titanium_1797013181262.jpg';
import diagnosticBenchImg from '../assets/images/iphone_diagnostic_bench_1797013180816.jpg';
import compactMiniImg from '../assets/images/iphone_compact_mini_1797013183982.jpg';

import naturalTitaniumDarkImg from '../assets/images/iphone_natural_titanium_dark_1797013880281.jpg';
import blackTitaniumDarkImg from '../assets/images/iphone_black_titanium_dark_1797013881068.jpg';
import desertTitaniumDarkImg from '../assets/images/iphone_desert_titanium_dark_1797013882853.jpg';
import whiteTitaniumDarkImg from '../assets/images/iphone_white_titanium_dark_1797013883773.jpg';
import blueTitaniumDarkImg from '../assets/images/iphone_blue_titanium_dark_1797013883487.jpg';
import compactBlackDarkImg from '../assets/images/iphone_compact_black_dark_1797013883857.jpg';

export type CategoryId = 'pro-max' | 'pro' | 'standard' | 'refurbished';
export type GradeId = 'Sealed' | 'Grade A+' | 'Grade A';
export type StorageOption = '128 GB' | '256 GB' | '512 GB' | '1 TB';
export type StudioRenderKey =
  | 'naturalTitanium'
  | 'blackTitanium'
  | 'desertTitanium'
  | 'whiteTitanium'
  | 'blueTitanium'
  | 'compactBlack';

export interface ProductCategory {
  id: CategoryId;
  label: string;
  accent: string;
  motif: 'triple-array' | 'pro-chassis' | 'dual-lens' | 'battery-cell';
  desc: string;
  detail: string;
}

export interface ModelSpec {
  id: string;
  code: string;
  name: string;
  category: CategoryId;
  releaseYear: number;
  chip: string;
  ram: string;
  display: string;
  refreshHz: string;
  brightnessNits: string;
  camera: string;
  chassis: string;
  connector: string;
  weightGrams: number;
  batteryMah: number;
  baseTradeIn: number;
  startingPrice: number;
  storages: StorageOption[];
  summary: string;
  inspectionNote: string;
}

export interface VerifiedUnit {
  id: string;
  serial: string;
  modelId: string;
  modelName: string;
  shortCode: string;
  category: CategoryId;
  finish: string;
  finishHex: string;
  storage: StorageOption;
  batteryHealth: number;
  batteryCycles: number;
  grade: GradeId;
  price: number;
  originalMsrp: number;
  unlocked: string;
  origin: string;
  featured: boolean;
  seed: number;
  benchNotes: string;
  renderKey: StudioRenderKey;
  photoKey: 'proTitanium' | 'compactMini' | 'heroLineup' | 'diagnosticBench';
}

export interface InspectionZone {
  id: string;
  name: string;
  subtitle: string;
  tolerance: string;
  instruments: string;
  checks: string[];
  plan: { x: number; y: number; w: number; h: number; fill: string; text: string };
}

export const TOKENS = {
  obsidian: '#0A0A0A',
  stage: '#111111',
  space: '#161618',
  border: '#2C2C2E',
  silver: '#F5F5F7',
  silverMuted: '#98989D',
  titanium: '#B8BCC4',
  slate: '#54545A',
  accent: '#FF4D00',
  alert: '#FF453A',
} as const;

export const GRADE_COLORS: Record<GradeId, { fill: string; text: string; short: string }> = {
  Sealed: { fill: TOKENS.accent, text: TOKENS.obsidian, short: 'Factory Sealed' },
  'Grade A+': { fill: TOKENS.titanium, text: TOKENS.obsidian, short: 'Zero Visible Wear' },
  'Grade A': { fill: TOKENS.slate, text: TOKENS.silver, short: 'Light Micro-Wear' },
};

export const STUDIO_RENDERS: Record<StudioRenderKey, { src: string; label: string }> = {
  naturalTitanium: { src: naturalTitaniumDarkImg, label: 'Natural Titanium studio render' },
  blackTitanium: { src: blackTitaniumDarkImg, label: 'Black Titanium studio render' },
  desertTitanium: { src: desertTitaniumDarkImg, label: 'Desert Titanium studio render' },
  whiteTitanium: { src: whiteTitaniumDarkImg, label: 'White Titanium studio render' },
  blueTitanium: { src: blueTitaniumDarkImg, label: 'Blue Titanium studio render' },
  compactBlack: { src: compactBlackDarkImg, label: 'Midnight Black compact studio render' },
};

export const MEDIA = {
  heroLineup: {
    src: heroLineupImg,
    alt: 'Four titanium and matte glass iPhones aligned on a millimeter-calibrated Swiss aluminum inspection plate',
    caption: 'Metrology Plate 01 — Every chassis verified to 0.05 mm frame flatness before listing.',
  },
  proTitanium: {
    src: proTitaniumImg,
    alt: 'Macro view of brushed natural titanium Pro iPhone showing triple-lens glass camera array',
    caption: 'Grade 5 Titanium Pro series — Sapphire lens elements inspected under 10× optical magnification.',
  },
  diagnosticBench: {
    src: diagnosticBenchImg,
    alt: 'Hardware inspection bench with Mitutoyo digital calipers, optical loupe, USB-C wattage meter, and two smartphones',
    caption: 'Zurich Inspection Bench — Live USB-PD draw verification, cycle count readout, and acoustic seal test.',
  },
  compactMini: {
    src: compactMiniImg,
    alt: 'Compact matte black dual-camera iPhone beside a brushed titanium Pro model',
    caption: 'Compact & Archival Stock — Verified 13 mini and Pro editions held in climate-controlled vault storage.',
  },
};

export const STORE_META = {
  name: 'UNIT/16',
  tagline: 'Spec-verified iPhones. Zero guesswork, studio-documented finishes, every battery cycle logged.',
  operator: 'UNIT/16 Metrology & Hardware AG',
  location: 'Talstrasse 84 · 8001 Zurich, CH',
  dispatch: 'Same-day insured DHL Express · Global',
  warranty: '12-month hardware warranty · 14-day return',
  totalStock: 480,
  stockBreakdown: {
    Sealed: 112,
    'Grade A+': 218,
    'Grade A': 150,
  },
  inspectionPoints: 42,
};

export const CATEGORIES: ProductCategory[] = [
  {
    id: 'pro-max',
    label: 'Pro Max',
    accent: TOKENS.accent,
    motif: 'triple-array',
    desc: '6.7"–6.9" flagship ProMotion displays, 5× tetraprism optics, maximum endurance cells.',
    detail: '4 verified units · From $889',
  },
  {
    id: 'pro',
    label: 'Pro',
    accent: TOKENS.silver,
    motif: 'pro-chassis',
    desc: '6.1"–6.3" Grade 5 titanium & stainless frames, 120 Hz LTPO OLED, USB 3 10 Gb/s.',
    detail: '5 verified units · From $629',
  },
  {
    id: 'standard',
    label: 'Standard',
    accent: TOKENS.titanium,
    motif: 'dual-lens',
    desc: 'Aerospace aluminum chassis, featherweight ergonomics, 48 MP dual-fusion optics.',
    detail: '4 verified units · From $649',
  },
  {
    id: 'refurbished',
    label: 'Refurbished',
    accent: TOKENS.silverMuted,
    motif: 'battery-cell',
    desc: 'Factory-spec archival units & compact 13 mini stock with 93%+ verified original cells.',
    detail: '3 verified units · From $389',
  },
];

export const MODEL_SPECS: ModelSpec[] = [
  {
    id: '16-pro-max',
    code: '16 PRO MAX',
    name: 'iPhone 16 Pro Max',
    category: 'pro-max',
    releaseYear: 2024,
    chip: 'A18 Pro (3 nm N3E)',
    ram: '8 GB LPDDR5X',
    display: '6.9" Super Retina XDR OLED',
    refreshHz: '1–120 Hz ProMotion',
    brightnessNits: '2,000 nits outdoor peak',
    camera: '48 MP Main + 48 MP UW + 12 MP 5× Tele',
    chassis: 'Grade 5 Titanium · Ceramic Shield Gen 2',
    connector: 'USB-C · USB 3 (10 Gb/s)',
    weightGrams: 227,
    batteryMah: 4685,
    baseTradeIn: 740,
    startingPrice: 1129,
    storages: ['256 GB', '512 GB', '1 TB'],
    summary: 'Largest display and longest battery runtime in the lineup with 4K 120 fps Dolby Vision capture and 5× tetraprism optics.',
    inspectionNote: 'Every 16 Pro Max undergoes Camera Control capacitive force calibration, thermal throttle check, and 4-mic spatial array sweep.',
  },
  {
    id: '16-pro',
    code: '16 PRO',
    name: 'iPhone 16 Pro',
    category: 'pro',
    releaseYear: 2024,
    chip: 'A18 Pro (3 nm N3E)',
    ram: '8 GB LPDDR5X',
    display: '6.3" Super Retina XDR OLED',
    refreshHz: '1–120 Hz ProMotion',
    brightnessNits: '2,000 nits outdoor peak',
    camera: '48 MP Main + 48 MP UW + 12 MP 5× Tele',
    chassis: 'Grade 5 Titanium · Ceramic Shield Gen 2',
    connector: 'USB-C · USB 3 (10 Gb/s)',
    weightGrams: 199,
    batteryMah: 3582,
    baseTradeIn: 640,
    startingPrice: 939,
    storages: ['128 GB', '256 GB', '512 GB', '1 TB'],
    summary: 'Identical camera array and A18 Pro silicon as the Pro Max in a pocketable 6.3-inch titanium enclosure.',
    inspectionNote: 'Verified for zero bezel gap, True Tone factory serial match, and sustained 10 Gb/s ProRes external SSD write stability.',
  },
  {
    id: '15-pro-max',
    code: '15 PRO MAX',
    name: 'iPhone 15 Pro Max',
    category: 'pro-max',
    releaseYear: 2023,
    chip: 'A17 Pro (3 nm N3B)',
    ram: '8 GB LPDDR5',
    display: '6.7" Super Retina XDR OLED',
    refreshHz: '1–120 Hz ProMotion',
    brightnessNits: '2,000 nits outdoor peak',
    camera: '48 MP Main + 12 MP UW + 12 MP 5× Tele',
    chassis: 'Grade 5 Titanium · Contoured Edge',
    connector: 'USB-C · USB 3 (10 Gb/s)',
    weightGrams: 221,
    batteryMah: 4441,
    baseTradeIn: 560,
    startingPrice: 889,
    storages: ['256 GB', '512 GB', '1 TB'],
    summary: 'First titanium flagship with 5× optical tetraprism zoom, Action button, and Apple Intelligence support.',
    inspectionNote: 'Bench-tested under sustained GPU load for thermal uniformity and inspected for PVD titanium rail discoloration.',
  },
  {
    id: '15-pro',
    code: '15 PRO',
    name: 'iPhone 15 Pro',
    category: 'pro',
    releaseYear: 2023,
    chip: 'A17 Pro (3 nm N3B)',
    ram: '8 GB LPDDR5',
    display: '6.1" Super Retina XDR OLED',
    refreshHz: '1–120 Hz ProMotion',
    brightnessNits: '2,000 nits outdoor peak',
    camera: '48 MP Main + 12 MP UW + 12 MP 3× Tele',
    chassis: 'Grade 5 Titanium · 187 g Lightest Pro',
    connector: 'USB-C · USB 3 (10 Gb/s)',
    weightGrams: 187,
    batteryMah: 3274,
    baseTradeIn: 480,
    startingPrice: 749,
    storages: ['128 GB', '256 GB', '512 GB', '1 TB'],
    summary: 'The lightest Pro iPhone since 2019 at 187 grams, pairing the 3× portrait focal length with USB-C 10 Gb/s.',
    inspectionNote: 'Includes full NAND speed verification, LiDAR depth-map validation, and original battery cycle audit.',
  },
  {
    id: '16',
    code: '16 STD',
    name: 'iPhone 16',
    category: 'standard',
    releaseYear: 2024,
    chip: 'A18 (3 nm N3E)',
    ram: '8 GB LPDDR5X',
    display: '6.1" Super Retina XDR OLED',
    refreshHz: '60 Hz Fixed',
    brightnessNits: '2,000 nits outdoor peak',
    camera: '48 MP Fusion + 12 MP Macro Ultrawide',
    chassis: 'Aerospace Aluminum · Color-Infused Glass',
    connector: 'USB-C · USB 2 (480 Mb/s)',
    weightGrams: 170,
    batteryMah: 3561,
    baseTradeIn: 450,
    startingPrice: 729,
    storages: ['128 GB', '256 GB', '512 GB'],
    summary: 'Featherweight 170 g daily driver with A18 silicon, 8 GB RAM, Action button, and Camera Control.',
    inspectionNote: 'Checked for uniform OLED grey scale at 5% luminance and verified IP68 barometric pressure seal.',
  },
  {
    id: '15',
    code: '15 STD',
    name: 'iPhone 15',
    category: 'standard',
    releaseYear: 2023,
    chip: 'A16 Bionic (4 nm)',
    ram: '6 GB LPDDR5',
    display: '6.1" Super Retina XDR OLED',
    refreshHz: '60 Hz Fixed',
    brightnessNits: '2,000 nits outdoor peak',
    camera: '48 MP Main + 12 MP Ultrawide',
    chassis: 'Aerospace Aluminum · Matte Textured Back',
    connector: 'USB-C · USB 2 (480 Mb/s)',
    weightGrams: 171,
    batteryMah: 3349,
    baseTradeIn: 360,
    startingPrice: 649,
    storages: ['128 GB', '256 GB', '512 GB'],
    summary: 'Matte glass ergonomics, Dynamic Island, USB-C charging, and 2× sensor-crop optical-quality zoom.',
    inspectionNote: 'Full Face ID dot-projector calibration check and MagSafe 15W coil efficiency verification.',
  },
  {
    id: '14-pro',
    code: '14 PRO',
    name: 'iPhone 14 Pro',
    category: 'refurbished',
    releaseYear: 2022,
    chip: 'A16 Bionic (4 nm)',
    ram: '6 GB LPDDR5',
    display: '6.1" Super Retina XDR OLED',
    refreshHz: '1–120 Hz ProMotion',
    brightnessNits: '2,000 nits outdoor peak',
    camera: '48 MP Main + 12 MP UW + 12 MP 3× Tele',
    chassis: 'Surgical-Grade Stainless Steel',
    connector: 'Lightning · USB 2 (480 Mb/s)',
    weightGrams: 206,
    batteryMah: 3200,
    baseTradeIn: 330,
    startingPrice: 549,
    storages: ['128 GB', '256 GB', '512 GB', '1 TB'],
    summary: 'Surgical stainless steel construction, first 48 MP ProRAW sensor, and 120 Hz Always-On display at high value.',
    inspectionNote: 'Polished steel rails examined under 5000K raking light; Lightning pins cleaned and tested for 27W fast charge.',
  },
  {
    id: '13-mini',
    code: '13 MINI',
    name: 'iPhone 13 mini',
    category: 'refurbished',
    releaseYear: 2021,
    chip: 'A15 Bionic (5 nm)',
    ram: '4 GB LPDDR4X',
    display: '5.4" Super Retina XDR OLED',
    refreshHz: '60 Hz Fixed',
    brightnessNits: '1,200 nits HDR peak',
    camera: '12 MP Sensor-Shift Main + 12 MP UW',
    chassis: 'Aerospace Aluminum · 141 g Ultra-Compact',
    connector: 'Lightning · USB 2 (480 Mb/s)',
    weightGrams: 141,
    batteryMah: 2438,
    baseTradeIn: 195,
    startingPrice: 389,
    storages: ['128 GB', '256 GB', '512 GB'],
    summary: 'The final true one-handed flagship at 141 grams and 64.2 mm wide. Curated archival stock with verified high-health cells.',
    inspectionNote: 'Sourced strictly from low-cycle enterprise reserves; every unit guaranteed ≥94% battery capacity with zero aftermarket parts.',
  },
];

export const VERIFIED_UNITS: VerifiedUnit[] = [
  {
    id: 'u16-0401',
    serial: 'U16-0401',
    modelId: '16-pro-max',
    modelName: 'iPhone 16 Pro Max',
    shortCode: '16PM',
    category: 'pro-max',
    finish: 'Natural Titanium',
    finishHex: '#B6B0A4',
    storage: '512 GB',
    batteryHealth: 100,
    batteryCycles: 0,
    grade: 'Sealed',
    price: 1329,
    originalMsrp: 1399,
    unlocked: 'Factory Unlocked · Dual eSIM',
    origin: 'CH / EU Model A3296',
    featured: true,
    seed: 101,
    benchNotes: 'Unopened factory pull-tabs intact. IMEI clean, zero activation date on record.',
    renderKey: 'naturalTitanium',
    photoKey: 'proTitanium',
  },
  {
    id: 'u16-0402',
    serial: 'U16-0402',
    modelId: '16-pro',
    modelName: 'iPhone 16 Pro',
    shortCode: '16P',
    category: 'pro',
    finish: 'Natural Titanium',
    finishHex: '#B6B0A4',
    storage: '256 GB',
    batteryHealth: 100,
    batteryCycles: 12,
    grade: 'Grade A+',
    price: 979,
    originalMsrp: 1099,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH / EU Model A3293',
    featured: true,
    seed: 112,
    benchNotes: '12 verified charge cycles. Zero marks on glass or Grade 5 rails under 10× loupe.',
    renderKey: 'naturalTitanium',
    photoKey: 'proTitanium',
  },
  {
    id: 'u16-0403',
    serial: 'U16-0403',
    modelId: '16-pro',
    modelName: 'iPhone 16 Pro',
    shortCode: '16P',
    category: 'pro',
    finish: 'Black Titanium',
    finishHex: '#3A3A3D',
    storage: '512 GB',
    batteryHealth: 99,
    batteryCycles: 28,
    grade: 'Grade A+',
    price: 1119,
    originalMsrp: 1299,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH / EU Model A3293',
    featured: true,
    seed: 124,
    benchNotes: 'Pristine matte glass back and oleophobic display coating at 100% factory contact angle.',
    renderKey: 'blackTitanium',
    photoKey: 'heroLineup',
  },
  {
    id: 'u16-0404',
    serial: 'U16-0404',
    modelId: '16-pro-max',
    modelName: 'iPhone 16 Pro Max',
    shortCode: '16PM',
    category: 'pro-max',
    finish: 'Desert Titanium',
    finishHex: '#CBB8A0',
    storage: '256 GB',
    batteryHealth: 100,
    batteryCycles: 19,
    grade: 'Grade A+',
    price: 1129,
    originalMsrp: 1199,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH / EU Model A3296',
    featured: true,
    seed: 135,
    benchNotes: 'Passed 42-point optical & barometric water-seal pressure test. 4685 mAh cell reading 101.2% nominal.',
    renderKey: 'desertTitanium',
    photoKey: 'proTitanium',
  },
  {
    id: 'u16-0405',
    serial: 'U16-0405',
    modelId: '15-pro',
    modelName: 'iPhone 15 Pro',
    shortCode: '15P',
    category: 'pro',
    finish: 'Blue Titanium',
    finishHex: '#465468',
    storage: '256 GB',
    batteryHealth: 97,
    batteryCycles: 64,
    grade: 'Grade A+',
    price: 789,
    originalMsrp: 1099,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'EU Model A3102',
    featured: true,
    seed: 147,
    benchNotes: 'Original factory battery at 97% health (64 cycles). USB 3 10 Gb/s transfer verified with SSD test.',
    renderKey: 'blueTitanium',
    photoKey: 'diagnosticBench',
  },
  {
    id: 'u16-0406',
    serial: 'U16-0406',
    modelId: '15-pro-max',
    modelName: 'iPhone 15 Pro Max',
    shortCode: '15PM',
    category: 'pro-max',
    finish: 'Natural Titanium',
    finishHex: '#B6B0A4',
    storage: '512 GB',
    batteryHealth: 96,
    batteryCycles: 82,
    grade: 'Grade A',
    price: 929,
    originalMsrp: 1399,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'EU Model A3106',
    featured: true,
    seed: 159,
    benchNotes: 'Flawless display and lenses. One faint 2 mm hairline near USB-C bezel visible only under studio light.',
    renderKey: 'naturalTitanium',
    photoKey: 'proTitanium',
  },
  {
    id: 'u16-0407',
    serial: 'U16-0407',
    modelId: '16',
    modelName: 'iPhone 16',
    shortCode: '16',
    category: 'standard',
    finish: 'White Titanium Ed.',
    finishHex: '#ECECE8',
    storage: '256 GB',
    batteryHealth: 100,
    batteryCycles: 0,
    grade: 'Sealed',
    price: 839,
    originalMsrp: 899,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH / EU Model A3287',
    featured: true,
    seed: 171,
    benchNotes: 'Factory sealed retail unit. Eligible for full manufacturer coverage on first activation.',
    renderKey: 'whiteTitanium',
    photoKey: 'compactMini',
  },
  {
    id: 'u16-0408',
    serial: 'U16-0408',
    modelId: '14-pro',
    modelName: 'iPhone 14 Pro',
    shortCode: '14P',
    category: 'refurbished',
    finish: 'Space Black',
    finishHex: '#333336',
    storage: '256 GB',
    batteryHealth: 95,
    batteryCycles: 104,
    grade: 'Grade A+',
    price: 599,
    originalMsrp: 1099,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'EU Model A2890',
    featured: true,
    seed: 183,
    benchNotes: 'Original serialized OLED, Face ID, and camera module. Zero aftermarket warnings in iOS Diagnostics.',
    renderKey: 'blackTitanium',
    photoKey: 'heroLineup',
  },
  {
    id: 'u16-0409',
    serial: 'U16-0409',
    modelId: '13-mini',
    modelName: 'iPhone 13 mini',
    shortCode: '13M',
    category: 'refurbished',
    finish: 'Midnight',
    finishHex: '#282E38',
    storage: '256 GB',
    batteryHealth: 98,
    batteryCycles: 39,
    grade: 'Grade A+',
    price: 449,
    originalMsrp: 799,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH Model A2628',
    featured: true,
    seed: 195,
    benchNotes: 'Rare archival stock from Zurich design studio reserve. 39 cycles total, crisp anodized aluminum edges.',
    renderKey: 'compactBlack',
    photoKey: 'compactMini',
  },
  {
    id: 'u16-0410',
    serial: 'U16-0410',
    modelId: '15',
    modelName: 'iPhone 15',
    shortCode: '15',
    category: 'standard',
    finish: 'Black',
    finishHex: '#35363A',
    storage: '128 GB',
    batteryHealth: 98,
    batteryCycles: 41,
    grade: 'Grade A+',
    price: 649,
    originalMsrp: 799,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'EU Model A3090',
    featured: true,
    seed: 207,
    benchNotes: 'Clean color-infused matte glass, zero dust under lens rings, full MagSafe alignment check passed.',
    renderKey: 'compactBlack',
    photoKey: 'compactMini',
  },
  // Additional Inventory Matrix Stock
  {
    id: 'u16-0411',
    serial: 'U16-0411',
    modelId: '16-pro-max',
    modelName: 'iPhone 16 Pro Max',
    shortCode: '16PM',
    category: 'pro-max',
    finish: 'White Titanium',
    finishHex: '#ECECE8',
    storage: '1 TB',
    batteryHealth: 100,
    batteryCycles: 4,
    grade: 'Grade A+',
    price: 1389,
    originalMsrp: 1599,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH / EU Model A3296',
    featured: false,
    seed: 219,
    benchNotes: 'Open-box studio demo with 4 cycles. Verified 1 TB NAND sequential write throughput.',
    renderKey: 'whiteTitanium',
    photoKey: 'proTitanium',
  },
  {
    id: 'u16-0412',
    serial: 'U16-0412',
    modelId: '16-pro',
    modelName: 'iPhone 16 Pro',
    shortCode: '16P',
    category: 'pro',
    finish: 'Desert Titanium',
    finishHex: '#CBB8A0',
    storage: '128 GB',
    batteryHealth: 100,
    batteryCycles: 0,
    grade: 'Sealed',
    price: 939,
    originalMsrp: 999,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH / EU Model A3293',
    featured: false,
    seed: 231,
    benchNotes: 'Factory sealed box verified via serial and weight check.',
    renderKey: 'desertTitanium',
    photoKey: 'proTitanium',
  },
  {
    id: 'u16-0413',
    serial: 'U16-0413',
    modelId: '15-pro',
    modelName: 'iPhone 15 Pro',
    shortCode: '15P',
    category: 'pro',
    finish: 'Black Titanium',
    finishHex: '#3A3A3D',
    storage: '128 GB',
    batteryHealth: 94,
    batteryCycles: 112,
    grade: 'Grade A',
    price: 749,
    originalMsrp: 999,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'EU Model A3102',
    featured: false,
    seed: 243,
    benchNotes: 'Clean screen with faint case sheen on bottom rail. Passed all 42 electrical checks.',
    renderKey: 'blackTitanium',
    photoKey: 'diagnosticBench',
  },
  {
    id: 'u16-0414',
    serial: 'U16-0414',
    modelId: '16',
    modelName: 'iPhone 16',
    shortCode: '16',
    category: 'standard',
    finish: 'Black',
    finishHex: '#35363A',
    storage: '128 GB',
    batteryHealth: 100,
    batteryCycles: 9,
    grade: 'Grade A+',
    price: 729,
    originalMsrp: 799,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH / EU Model A3287',
    featured: false,
    seed: 255,
    benchNotes: '9 charge cycles, spotless glass, verified Camera Control tactile switch.',
    renderKey: 'compactBlack',
    photoKey: 'compactMini',
  },
  {
    id: 'u16-0415',
    serial: 'U16-0415',
    modelId: '15',
    modelName: 'iPhone 15',
    shortCode: '15',
    category: 'standard',
    finish: 'Blue Titanium Ed.',
    finishHex: '#465468',
    storage: '256 GB',
    batteryHealth: 95,
    batteryCycles: 91,
    grade: 'Grade A',
    price: 689,
    originalMsrp: 899,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'EU Model A3090',
    featured: false,
    seed: 267,
    benchNotes: 'Minor micro-scuff on corner bevel; OLED panel spotless with zero burn-in.',
    renderKey: 'blueTitanium',
    photoKey: 'heroLineup',
  },
  {
    id: 'u16-0416',
    serial: 'U16-0416',
    modelId: '13-mini',
    modelName: 'iPhone 13 mini',
    shortCode: '13M',
    category: 'refurbished',
    finish: 'Starlight White',
    finishHex: '#ECEAE4',
    storage: '128 GB',
    batteryHealth: 94,
    batteryCycles: 118,
    grade: 'Grade A',
    price: 389,
    originalMsrp: 699,
    unlocked: 'Factory Unlocked · SIM + eSIM',
    origin: 'CH Model A2628',
    featured: false,
    seed: 279,
    benchNotes: 'Original battery at 94% health, light micro-marks on screen invisible when lit.',
    renderKey: 'whiteTitanium',
    photoKey: 'compactMini',
  },
];

export const INSPECTION_ZONES: InspectionZone[] = [
  {
    id: 'display',
    name: 'OLED Display & Glass',
    subtitle: 'Zone 01 · Optical & Colorimetry',
    tolerance: 'Zero dead pixels · ΔE < 1.5',
    instruments: '10× Loupe + 5000K Raking Light + Colorimeter',
    checks: [
      'Grade A+: Zero scratches visible at 20 cm under 5000K studio light',
      'Grade A: Up to 2 faint micro-marks invisible when screen is illuminated',
      'True Tone, 120 Hz ProMotion sweep, and oleophobic contact angle verified',
      'Zero grey-scale uniformity banding or status-bar burn-in',
    ],
    plan: { x: 1, y: 1, w: 18, h: 13, fill: '#1C1C20', text: TOKENS.silver },
  },
  {
    id: 'cameras',
    name: 'Camera Optics & LiDAR',
    subtitle: 'Zone 02 · Sapphire & Stabilization',
    tolerance: 'Zero internal dust · 100% OIS lock',
    instruments: 'Collimated Focus Chart + Macro Loupe',
    checks: [
      'Sapphire lens covers examined for coating haze or edge chips',
      '0.5×, 1×, 3×/5× optical switches tested on USAF 1951 resolution target',
      'Sensor-shift OIS and LiDAR depth mesh calibrated',
      'Original factory paired camera module (zero non-genuine warnings)',
    ],
    plan: { x: 20, y: 1, w: 19, h: 7, fill: '#222226', text: TOKENS.silver },
  },
  {
    id: 'battery',
    name: 'Battery Cell & Cycles',
    subtitle: 'Zone 03 · Electrical Metrology',
    tolerance: '≥ 94% Health · Verified Cycle Log',
    instruments: 'USB-PD Power Analyzer + iOS Sysdiagnose',
    checks: [
      'Exact charge cycle count published on every individual listing',
      'Sealed: 100% health · 0 cycles (factory unopened)',
      'Grade A+: 96–100% original cell health · peak voltage sag tested',
      'Grade A: 93–97% original cell health · fast-charge 27W verified',
    ],
    plan: { x: 20, y: 9, w: 19, h: 6, fill: '#19191C', text: TOKENS.silver },
  },
  {
    id: 'chassis',
    name: 'Titanium / Aluminum Chassis',
    subtitle: 'Zone 04 · Structural Flatness',
    tolerance: '± 0.05 mm flatness · Zero drops',
    instruments: 'Mitutoyo Digital Calipers + Granite Plate',
    checks: [
      'Zero frame bends, corner dings, or cracked rear glass permitted on any grade',
      'Grade A+: Indistinguishable from new at arm’s length',
      'Grade A: Minor rail sheen or hairline micro-mark near port bezel only',
      'IP68 acoustic barometric seal tested without opening factory gasket',
    ],
    plan: { x: 1, y: 15, w: 18, h: 7, fill: '#161618', text: TOKENS.silver },
  },
  {
    id: 'logic',
    name: 'Logic, Face ID & Radios',
    subtitle: 'Zone 05 · RF & Biometrics',
    tolerance: '100% Serial Match · Clean IMEI',
    instruments: '5G / Wi-Fi 7 Chamber + GSMA Blacklist Audit',
    checks: [
      'Verified factory-unlocked across global 5G and LTE bands',
      'Zero iCloud Activation Lock, zero MDM enterprise profiles, clean GSMA IMEI',
      'Face ID infrared flood illuminator and dot projector latency verified',
      'All 4 studio microphones and stereo speakers swept 80 Hz–16 kHz',
    ],
    plan: { x: 20, y: 16, w: 11, h: 6, fill: '#1E1E22', text: TOKENS.silver },
  },
  {
    id: 'port',
    name: 'USB-C & MagSafe',
    subtitle: 'Zone 06 · I/O Throughput',
    tolerance: '10 Gb/s USB 3 · 25W MagSafe',
    instruments: 'NVMe SSD Harness + Force Gauge',
    checks: [
      'Pro USB-C ports tested at sustained 10 Gb/s external SSD write speed',
      'Connector retention tension checked for crisp mechanical snap',
      'MagSafe alignment ring and wireless charging thermal curve validated',
      'Includes fresh braided USB-C cable inside every UNIT/16 archive box',
    ],
    plan: { x: 32, y: 16, w: 7, h: 6, fill: '#26262A', text: TOKENS.silver },
  },
];

export const STORE_FAQS = [
  {
    q: 'Are the battery health percentages and cycle counts real for each unit?',
    a: 'Yes. Unlike bulk marketplaces that promise "80%+ random battery", UNIT/16 logs every device by its own serial ID (e.g. U16-0402) and prints its exact cycle count and cell health on the inspection card.',
  },
  {
    q: 'Does UNIT/16 use third-party replacement screens or aftermarket batteries?',
    a: 'Never. Every unit sold on UNIT/16 retains 100% original factory-paired Apple components with zero Parts & Service History warnings in iOS Settings.',
  },
  {
    q: 'How does Trade-In credit work at checkout?',
    a: 'Use our Trade-In Estimator to lock an instant valuation for your current iPhone and apply it directly to your shopping bag. We include a prepaid insured return box inside your delivery—you have 14 days to transfer data and ship your old device.',
  },
  {
    q: 'What is the difference between Sealed, Grade A+, and Grade A?',
    a: 'Sealed units are factory unopened with 0 battery cycles. Grade A+ units show zero visible wear at 20 cm and carry 95–100% battery health. Grade A units have spotless screens when lit with at most minor micro-wear on rails and 93%+ battery health.',
  },
  {
    q: 'Are all devices unlocked for international carriers and eSIM?',
    a: 'Every iPhone in our vault is permanently factory unlocked with a verified clean GSMA IMEI and zero MDM or carrier financing locks.',
  },
  {
    q: 'Is this an actual live payment store?',
    a: 'No. UNIT/16 is a boutique e-commerce showcase demonstrating spec-first hardware retail. Placing an order generates a verified local receipt preview without charging a card.',
  },
];

export function getCategory(id: CategoryId): ProductCategory {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
}

export function getModelSpec(id: string): ModelSpec {
  return MODEL_SPECS.find((m) => m.id === id) || MODEL_SPECS[0];
}

export function getUnitById(id: string): VerifiedUnit | undefined {
  return VERIFIED_UNITS.find((u) => u.id === id);
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
