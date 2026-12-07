import React from 'react';
import {
  CalendarCheck,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import {
  CALIPER_OPTIONS,
  PAINT_OPTIONS,
  TRIM_PACKAGES,
  formatKgs,
} from '../data/carData';
import type {
  CaliperOption,
  CarModelSpec,
  ModalMode,
  PaintOption,
  TrimPackage,
} from '../types/showroom';

interface ProductConfiguratorProps {
  carModel: CarModelSpec;
  selectedPaint: PaintOption;
  onSelectPaint: (paint: PaintOption) => void;
  selectedCaliper: CaliperOption;
  onSelectCaliper: (caliper: CaliperOption) => void;
  selectedTrim: TrimPackage;
  onSelectTrim: (trim: TrimPackage) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onOpenModal: (mode: ModalMode) => void;
}

export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
  carModel,
  selectedPaint,
  onSelectPaint,
  selectedCaliper,
  onSelectCaliper,
  selectedTrim,
  onSelectTrim,
  isFavorite,
  onToggleFavorite,
  onOpenModal,
}) => {
  const caliperCost = carModel.supportsCaliperColor ? selectedCaliper.priceDelta : 0;
  const totalPrice =
    carModel.basePriceKgs +
    selectedPaint.priceDelta +
    selectedTrim.priceDelta +
    caliperCost;
  const monthlyLease = Math.round(totalPrice / 48);

  const effectivePower = carModel.basePowerHp + selectedTrim.powerDeltaHp;
  const effectiveAccel = Math.max(
    2.8,
    +(carModel.baseAccelSec + selectedTrim.accelDeltaSec).toFixed(1)
  );
  const effectiveSpeed = carModel.topSpeedKmh + selectedTrim.topSpeedDeltaKmh;

  return (
    <aside id="configurator" className="config-card">
      <div className="config-header">
        <div className="config-meta-row">
          <span className="eyebrow">{carModel.seriesCode}</span>
          <span className="stock-pill">
            <Check size={12} /> {carModel.badgeText}
          </span>
        </div>

        <h1 className="product-title">{carModel.name}</h1>
        <p className="product-subtitle">{carModel.tagline}</p>
      </div>

      {/* Porsche-style price & lease summary */}
      <div className="price-summary">
        <div>
          <span className="price-caption">Итоговая стоимость</span>
          <div className="price-main">{formatKgs(totalPrice)}</div>
          <div className="price-lease">
            Лизинг от {formatKgs(monthlyLease)} / мес.
          </div>
        </div>
        <div className="warranty-note">
          <ShieldCheck size={16} />
          <span>Гарантия 3 года</span>
        </div>
      </div>

      {/* Telemetry trio */}
      <div className="telemetry-strip">
        <div className="telemetry-cell">
          <span className="telemetry-value">{effectivePower} л.с.</span>
          <span className="telemetry-label">Мощность</span>
        </div>
        <div className="telemetry-cell">
          <span className="telemetry-value">{effectiveAccel} с</span>
          <span className="telemetry-label">0–100 км/ч</span>
        </div>
        <div className="telemetry-cell">
          <span className="telemetry-value">{effectiveSpeed} км/ч</span>
          <span className="telemetry-label">Макс. скорость</span>
        </div>
      </div>

      {/* Step 1: Paint */}
      <div className="config-step">
        <div className="step-head">
          <span className="step-title">1. Цвет экстерьера</span>
          <span className="step-value">
            {selectedPaint.name}
            {selectedPaint.priceDelta > 0
              ? ` (+${formatKgs(selectedPaint.priceDelta)})`
              : ' (База)'}
          </span>
        </div>

        <div className="swatch-grid" role="radiogroup" aria-label="Цвет кузова">
          {PAINT_OPTIONS.map((paint) => {
            const active = paint.id === selectedPaint.id;
            return (
              <button
                key={paint.id}
                type="button"
                className={`swatch-btn ${active ? 'selected' : ''}`}
                style={{ backgroundColor: paint.hex }}
                onClick={() => onSelectPaint(paint)}
                title={`${paint.name} (${paint.category})`}
                aria-label={paint.name}
                aria-checked={active}
                role="radio"
              />
            );
          })}
        </div>
      </div>

      {/* Step 2: Brake Calipers (for M4) */}
      {carModel.supportsCaliperColor && (
        <div className="config-step">
          <div className="step-head">
            <span className="step-title">2. Тормозные суппорты</span>
            <span className="step-value">
              {selectedCaliper.name}
              {selectedCaliper.priceDelta > 0
                ? ` (+${formatKgs(selectedCaliper.priceDelta)})`
                : ' (База)'}
            </span>
          </div>

          <div className="caliper-row" role="radiogroup" aria-label="Цвет суппортов">
            {CALIPER_OPTIONS.map((cal) => {
              const active = cal.id === selectedCaliper.id;
              return (
                <button
                  key={cal.id}
                  type="button"
                  className={`caliper-chip ${active ? 'selected' : ''}`}
                  onClick={() => onSelectCaliper(cal)}
                  aria-checked={active}
                  role="radio"
                >
                  <span
                    className="caliper-dot"
                    style={{ backgroundColor: cal.hex }}
                  />
                  <span>{cal.name.replace('M ', '')}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Trim Packages */}
      <div className="config-step">
        <div className="step-head">
          <span className="step-title">
            {carModel.supportsCaliperColor ? '3. Пакет исполнения' : '2. Пакет исполнения'}
          </span>
          <span className="step-value">{selectedTrim.name}</span>
        </div>

        <div className="trim-list" role="radiogroup" aria-label="Комплектация">
          {TRIM_PACKAGES.map((trim) => {
            const active = trim.id === selectedTrim.id;
            return (
              <button
                key={trim.id}
                type="button"
                className={`trim-option ${active ? 'selected' : ''}`}
                onClick={() => onSelectTrim(trim)}
                aria-checked={active}
                role="radio"
              >
                <span className="trim-info">
                  <span className="trim-name">{trim.name}</span>
                  <span className="trim-desc">{trim.description}</span>
                </span>
                <span className="trim-delta">
                  {trim.priceDelta === 0
                    ? 'Включено'
                    : `+${formatKgs(trim.priceDelta)}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="cta-group">
        <button
          type="button"
          className="btn-primary"
          onClick={() => onOpenModal('reserve')}
        >
          <ShoppingBag size={17} />
          <span>Забронировать — {formatKgs(totalPrice)}</span>
        </button>

        <div className="btn-secondary-row">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onOpenModal('test-drive')}
          >
            <CalendarCheck size={16} />
            <span>Записаться на тест-драйв</span>
          </button>

          <button
            type="button"
            className={`btn-fav ${isFavorite ? 'active' : ''}`}
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Удалить из избранного' : 'Сохранить в избранное'}
            title="Сохранить конфигурацию"
          >
            <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </aside>
  );
};
