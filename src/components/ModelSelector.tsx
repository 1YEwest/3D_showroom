import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, SlidersHorizontal } from 'lucide-react';
import { CAR_MODELS, formatKgs } from '../data/carData';
import type {
  CarModelSpec,
  DriveFilter,
  ModelCategory,
} from '../types/showroom';

interface ModelSelectorProps {
  selectedModel: CarModelSpec;
  onSelectModel: (model: CarModelSpec) => void;
}

type SortMode = 'default' | 'price-asc' | 'power-desc';

const CATEGORY_TABS: { id: ModelCategory; label: string }[] = [
  { id: 'all', label: 'Все модели' },
  { id: 'track', label: 'Track / Widebody' },
  { id: 'm4', label: 'M4 Competition' },
  { id: 'coupe', label: 'Classic Coupé' },
];

export const ModelSelector: React.FC<ModelSelectorProps> = ({
  selectedModel,
  onSelectModel,
}) => {
  const [category, setCategory] = useState<ModelCategory>('all');
  const [drive, setDrive] = useState<DriveFilter>('all');
  const [sortBy, setSortBy] = useState<SortMode>('default');

  const filteredModels = useMemo(() => {
    const base = CAR_MODELS.filter((m) => {
      if (category !== 'all' && m.category !== category) return false;
      if (drive !== 'all' && m.drive !== drive) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.basePriceKgs - b.basePriceKgs);
    }
    if (sortBy === 'power-desc') {
      return [...base].sort((a, b) => b.basePowerHp - a.basePowerHp);
    }
    return base;
  }, [category, drive, sortBy]);

  return (
    <section id="models" className="model-finder" aria-label="Выбор модели">
      <div className="model-finder-head">
        <div>
          <span className="eyebrow">МОДЕЛЬНЫЙ РЯД • ВЫБОР АВТОМОБИЛЯ</span>
          <h2 className="finder-title">Выберите модель для 3D-конфигурации</h2>
        </div>

        <div className="finder-controls">
          <div className="finder-tabs" role="tablist" aria-label="Категории моделей">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                className={`finder-tab ${category === tab.id ? 'active' : ''}`}
                onClick={() => setCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="finder-selects">
            <label className="select-wrap" aria-label="Фильтр по приводу">
              <SlidersHorizontal size={13} />
              <select
                value={drive}
                onChange={(e) => setDrive(e.target.value as DriveFilter)}
              >
                <option value="all">Привод: Любой</option>
                <option value="xDrive">M xDrive (Полный)</option>
                <option value="RWD">Задний (RWD)</option>
              </select>
            </label>

            <label className="select-wrap" aria-label="Сортировка моделей">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
              >
                <option value="default">Сортировка: Рекомендуемые</option>
                <option value="price-asc">Сначала доступнее</option>
                <option value="power-desc">По мощности (л.с.)</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {filteredModels.length === 0 ? (
        <div className="finder-empty">
          <span>По выбранным фильтрам модели не найдены.</span>
          <button
            type="button"
            className="btn-outline-sm"
            onClick={() => {
              setCategory('all');
              setDrive('all');
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="model-cards-grid">
          {filteredModels.map((model) => {
            const isSelected = model.id === selectedModel.id;
            return (
              <button
                key={model.id}
                type="button"
                className={`model-card ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectModel(model)}
                aria-pressed={isSelected}
              >
                <div className="model-card-top">
                  <span className="model-series-code">{model.seriesCode}</span>
                  <span className={`model-status-tag ${isSelected ? 'active' : ''}`}>
                    {isSelected ? (
                      <>
                        <Check size={12} /> Выбрано
                      </>
                    ) : (
                      model.badgeText
                    )}
                  </span>
                </div>

                <div className="model-card-body">
                  <h3 className="model-card-name">{model.name}</h3>
                  <p className="model-card-tagline">{model.tagline}</p>
                </div>

                <div className="model-card-metrics">
                  <div>
                    <span className="metric-val">{model.basePowerHp} л.с.</span>
                    <span className="metric-lbl">Мощность</span>
                  </div>
                  <div>
                    <span className="metric-val">{model.baseAccelSec} с</span>
                    <span className="metric-lbl">0–100 км/ч</span>
                  </div>
                  <div>
                    <span className="metric-val">{model.drive}</span>
                    <span className="metric-lbl">Привод</span>
                  </div>
                </div>

                <div className="model-card-footer">
                  <div>
                    <span className="price-from-label">Цена от</span>
                    <span className="model-card-price">
                      {formatKgs(model.basePriceKgs)}
                    </span>
                  </div>
                  <span className="model-card-arrow">
                    {isSelected ? 'В 3D-студии' : 'Открыть в 3D'}
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
