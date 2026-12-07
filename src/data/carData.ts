import type {
  CaliperOption,
  CameraPreset,
  CarModelSpec,
  PaintOption,
  TrimPackage,
} from '../types/showroom';

export const CAR_MODELS: CarModelSpec[] = [
  {
    id: 'm4-adro',
    seriesCode: 'G82 ADRO EDITION',
    name: 'BMW M4 Competition Adro Kit',
    shortName: 'M4 Adro Widebody',
    tagline: 'Карбоновый аэродинамический пакет ADRO, кованые диски и перфорированные тормоза',
    category: 'track',
    drive: 'xDrive',
    basePriceKgs: 11_450_000,
    basePowerHp: 530,
    baseAccelSec: 3.5,
    topSpeedKmh: 290,
    engine: '3.0L S58 TwinPower Turbo R6',
    transmission: '8-АКПП M Steptronic • M xDrive',
    consumption: '10.1 л / 100 км',
    dimensions: '4794 × 1887 × 1393 мм',
    modelBasePath: `${import.meta.env.BASE_URL}models/m4-adro/`,
    mtlFile: 'bmw_m4_adro.mtl',
    objFile: 'bmw_m4_adro.obj',
    rotationY: 0,
    paintMaterialNames: [
      'untitledBMW_M4CompetitionG82TNR3_2021PaintTNR_Material_008',
    ],
    caliperMaterialNames: [
      'bBMW_M4CompetitionG82TNR0_2021_CallipersCalliperGloss_Material1',
    ],
    glassMaterialNames: [
      'untitledBMW_M4CompetitionG82TNR3_2021Window_Material1',
    ],
    lightMaterialNames: [
      'untitledBMW_M4CompetitionG82TNR3_2021LightD_Material1',
    ],
    taillightMaterialNames: ['phong1'],
    supportsCaliperColor: true,
    badgeText: 'Флагман шоурума',
  },
  {
    id: 'm4-comp',
    seriesCode: 'G82 COMPETITION',
    name: 'BMW M4 Competition Coupé',
    shortName: 'M4 Competition',
    tagline: 'Эталонное спортивное купе G82 с фирменной оптикой и задним/полным приводом',
    category: 'm4',
    drive: 'xDrive',
    basePriceKgs: 10_200_000,
    basePowerHp: 510,
    baseAccelSec: 3.9,
    topSpeedKmh: 250,
    engine: '3.0L S58 TwinPower Turbo R6',
    transmission: '8-АКПП M Steptronic',
    consumption: '9.8 л / 100 км',
    dimensions: '4794 × 1887 × 1393 мм',
    modelBasePath: `${import.meta.env.BASE_URL}models/m4-comp/`,
    mtlFile: 'bmw_m4_comp.mtl',
    objFile: 'bmw_m4_comp.obj',
    rotationY: 0,
    paintMaterialNames: ['Material_692'],
    caliperMaterialNames: ['Material_773'],
    glassMaterialNames: ['Material_699', 'Material_775'],
    lightMaterialNames: ['Material_717', 'Material_718'],
    taillightMaterialNames: ['Material_740', 'Material_773'],
    supportsCaliperColor: true,
    badgeText: 'В наличии • 2026',
  },
];

export const PAINT_OPTIONS: PaintOption[] = [
  {
    id: 'isle-of-man',
    name: 'Isle of Man Green',
    category: 'Individual',
    hex: '#0f5c4d',
    priceDelta: 240_000,
  },
  {
    id: 'frozen-portimao',
    name: 'Portimao Blue Metallic',
    category: 'Металлик',
    hex: '#1646a8',
    priceDelta: 120_000,
  },
  {
    id: 'toronto-red',
    name: 'Toronto Red Metallic',
    category: 'Металлик',
    hex: '#b91c1c',
    priceDelta: 120_000,
  },
  {
    id: 'sao-paulo',
    name: 'Sao Paulo Yellow',
    category: 'Individual',
    hex: '#d4c31e',
    priceDelta: 195_000,
  },
  {
    id: 'brooklyn-grey',
    name: 'Brooklyn Grey',
    category: 'Металлик',
    hex: '#64748b',
    priceDelta: 90_000,
  },
  {
    id: 'alpine-white',
    name: 'Alpine White',
    category: 'Стандарт',
    hex: '#eceff4',
    priceDelta: 0,
  },
  {
    id: 'sapphire-black',
    name: 'Black Sapphire',
    category: 'Металлик',
    hex: '#14171f',
    priceDelta: 90_000,
  },
];

export const CALIPER_OPTIONS: CaliperOption[] = [
  { id: 'red', name: 'M Red Gloss', hex: '#c81e1e', priceDelta: 0 },
  { id: 'blue', name: 'M Blue Metallic', hex: '#1d4ed8', priceDelta: 0 },
  { id: 'gold', name: 'M Carbon Ceramic Gold', hex: '#d4a017', priceDelta: 420_000 },
  { id: 'black', name: 'High-Gloss Black', hex: '#18181b', priceDelta: 45_000 },
];

export const TRIM_PACKAGES: TrimPackage[] = [
  {
    id: 'base',
    name: 'M Dynamic Base',
    description: 'Спортивные кресла M, адаптивная подвеска, цифровая приборка',
    priceDelta: 0,
    powerDeltaHp: 0,
    accelDeltaSec: 0,
    topSpeedDeltaKmh: 0,
    highlights: [
      'Лазерная / светодиодная оптика BMW Individual Shadow Line',
      'Спортивные сиденья M с подогревом и электрорегулировкой',
      'Трёхзонный климат-контроль и акустика Harman Kardon',
    ],
  },
  {
    id: 'competition-pro',
    name: 'M Competition Package',
    description: 'Кованые диски R19/R20, выхлоп M Sport, карбоновая крыша',
    priceDelta: 650_000,
    powerDeltaHp: 20,
    accelDeltaSec: -0.2,
    topSpeedDeltaKmh: 15,
    highlights: [
      'Разноширокие кованые диски 826M и выхлопная система M Sport',
      'Крыша из армированного углепластика (CFRP)',
      'Система M Drive Professional с телеметрией круга и дрифт-анализатором',
    ],
  },
  {
    id: 'csl-carbon',
    name: 'M Track & Carbon Pack',
    description: 'Карбон-керамические тормоза, ковши M Carbon, снятие ограничителя',
    priceDelta: 1_380_000,
    powerDeltaHp: 40,
    accelDeltaSec: -0.4,
    topSpeedDeltaKmh: 40,
    highlights: [
      'Карбоновые ковшеобразные сиденья M Carbon (-9.6 кг)',
      'Пакет M Driver’s Package (повышение максимальной скорости)',
      'Внешний карбоновый сплиттер, диффузор и зеркала M Carbon',
    ],
  },
];

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'hero',
    label: '3/4 Экстерьер',
    position: [4.25, 1.65, 4.45],
    target: [0, 0.55, 0],
  },
  {
    id: 'front',
    label: 'Спереди',
    position: [0.08, 1.25, 5.3],
    target: [0, 0.55, 0],
  },
  {
    id: 'side',
    label: 'Профиль',
    position: [5.5, 1.25, 0.0],
    target: [0, 0.55, 0],
  },
  {
    id: 'rear',
    label: 'Сзади',
    position: [-0.15, 1.35, -5.3],
    target: [0, 0.55, 0],
  },
  {
    id: 'top',
    label: 'Сверху',
    position: [0.01, 5.7, 1.7],
    target: [0, 0.35, 0],
  },
];

export function formatKgs(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(amount) + ' сом';
}
