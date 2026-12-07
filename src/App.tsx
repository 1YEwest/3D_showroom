import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { BookingModal } from './components/BookingModal';
import { CarViewer3D } from './components/CarViewer3D';
import { Header } from './components/Header';
import { ModelSelector } from './components/ModelSelector';
import { ProductConfigurator } from './components/ProductConfigurator';
import { SpecsSection } from './components/SpecsSection';
import {
  CALIPER_OPTIONS,
  CAR_MODELS,
  PAINT_OPTIONS,
  TRIM_PACKAGES,
} from './data/carData';
import type {
  CaliperOption,
  CameraPresetId,
  CarModelSpec,
  ModalMode,
  PaintOption,
  StudioTheme,
  TrimPackage,
} from './types/showroom';

export function App() {
  const [selectedModel, setSelectedModel] = useState<CarModelSpec>(CAR_MODELS[0]);
  const [selectedPaint, setSelectedPaint] = useState<PaintOption>(PAINT_OPTIONS[0]);
  const [selectedCaliper, setSelectedCaliper] = useState<CaliperOption>(
    CALIPER_OPTIONS[0]
  );
  const [selectedTrim, setSelectedTrim] = useState<TrimPackage>(TRIM_PACKAGES[1]);
  const [studioTheme, setStudioTheme] = useState<StudioTheme>('light');
  const [activePreset, setActivePreset] = useState<CameraPresetId>('hero');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [cartCount, setCartCount] = useState<number>(0);
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  const isFavorite = favoriteIds.includes(selectedModel.id);

  const handleToggleFavorite = () => {
    setFavoriteIds((prev) =>
      prev.includes(selectedModel.id)
        ? prev.filter((id) => id !== selectedModel.id)
        : [...prev, selectedModel.id]
    );
  };

  return (
    <div id="top" className={`app-shell theme-${studioTheme}`}>
      <Header
        studioTheme={studioTheme}
        onToggleTheme={() =>
          setStudioTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
        favoritesCount={favoriteIds.length}
        cartCount={cartCount}
        onOpenCart={() => setModalMode('reserve')}
        modelsCount={CAR_MODELS.length}
      />

      <main className="page-main">
        <div className="breadcrumbs" aria-label="Хлебные крошки">
          <span>BAYERNWERK</span>
          <ChevronRight size={13} />
          <span>Модели</span>
          <ChevronRight size={13} />
          <span className="current">{selectedModel.name}</span>
        </div>

        {/* Porsche-style model lineup & filter selector */}
        <ModelSelector
          selectedModel={selectedModel}
          onSelectModel={(model) => {
            setSelectedModel(model);
            setActivePreset('hero');
          }}
        />

        {/* Main 3D Stage + Precision Configurator */}
        <section id="showroom" className="showroom-grid">
          <CarViewer3D
            carModel={selectedModel}
            paintHex={selectedPaint.hex}
            paintName={selectedPaint.name}
            caliperHex={selectedCaliper.hex}
            studioTheme={studioTheme}
            activePreset={activePreset}
            onSelectPreset={setActivePreset}
          />

          <ProductConfigurator
            carModel={selectedModel}
            selectedPaint={selectedPaint}
            onSelectPaint={setSelectedPaint}
            selectedCaliper={selectedCaliper}
            onSelectCaliper={setSelectedCaliper}
            selectedTrim={selectedTrim}
            onSelectTrim={setSelectedTrim}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
            onOpenModal={setModalMode}
          />
        </section>

        <SpecsSection
          carModel={selectedModel}
          selectedTrim={selectedTrim}
          paintName={selectedPaint.name}
        />
      </main>

      <footer className="site-footer">
        BAYERNWERK M STUDIO — Премиальный 3D-конфигуратор на базе React, TypeScript,
        Vite и Three.js (OBJLoader / MTLLoader / OrbitControls). Все цены указаны в
        кыргызских сомах (KGS).
      </footer>

      <BookingModal
        key={`${modalMode ?? 'closed'}-${selectedModel.id}`}
        mode={modalMode}
        onClose={() => setModalMode(null)}
        carModel={selectedModel}
        selectedPaint={selectedPaint}
        selectedCaliper={selectedCaliper}
        selectedTrim={selectedTrim}
        onConfirmReserve={() => setCartCount((c) => c + 1)}
      />
    </div>
  );
}

export default App;
