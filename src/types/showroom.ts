export type CameraPresetId = 'hero' | 'front' | 'side' | 'rear' | 'top';

export type StudioTheme = 'light' | 'dark';

export type ModalMode = 'reserve' | 'test-drive' | null;

export type ModelCategory = 'all' | 'm4' | 'track' | 'coupe';

export type DriveFilter = 'all' | 'xDrive' | 'RWD';

export interface CarModelSpec {
  id: string;
  seriesCode: string;
  name: string;
  shortName: string;
  tagline: string;
  category: Exclude<ModelCategory, 'all'>;
  drive: Exclude<DriveFilter, 'all'>;
  basePriceKgs: number;
  basePowerHp: number;
  baseAccelSec: number;
  topSpeedKmh: number;
  engine: string;
  transmission: string;
  consumption: string;
  dimensions: string;
  modelBasePath: string;
  mtlFile: string;
  objFile: string;
  rotationY: number;
  paintMaterialNames: string[];
  caliperMaterialNames: string[];
  glassMaterialNames: string[];
  lightMaterialNames: string[];
  taillightMaterialNames: string[];
  supportsCaliperColor: boolean;
  badgeText: string;
}

export interface PaintOption {
  id: string;
  name: string;
  category: 'Стандарт' | 'Металлик' | 'Individual';
  hex: string;
  priceDelta: number;
}

export interface CaliperOption {
  id: string;
  name: string;
  hex: string;
  priceDelta: number;
}

export interface TrimPackage {
  id: string;
  name: string;
  description: string;
  priceDelta: number;
  powerDeltaHp: number;
  accelDeltaSec: number;
  topSpeedDeltaKmh: number;
  highlights: string[];
}

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}
