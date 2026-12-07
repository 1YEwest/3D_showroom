import React, { useState } from 'react';
import { Box, Fuel, Gauge, Settings2, Shield, Zap } from 'lucide-react';
import type { CarModelSpec, TrimPackage } from '../types/showroom';

interface SpecsSectionProps {
  carModel: CarModelSpec;
  selectedTrim: TrimPackage;
  paintName: string;
}

type TabKey = 'tech' | 'features' | 'model3d';

export const SpecsSection: React.FC<SpecsSectionProps> = ({
  carModel,
  selectedTrim,
  paintName,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('tech');

  const powerHp = carModel.basePowerHp + selectedTrim.powerDeltaHp;
  const accelSec = Math.max(
    2.8,
    +(carModel.baseAccelSec + selectedTrim.accelDeltaSec).toFixed(1)
  );
  const topSpeedKmh = carModel.topSpeedKmh + selectedTrim.topSpeedDeltaKmh;

  return (
    <section id="specs" className="details-section">
      <div className="details-header">
        <div>
          <span className="eyebrow">ТЕХНИЧЕСКИЙ ПАСПОРТ</span>
          <h2>Характеристики {carModel.name}</h2>
          <p className="details-sub">
            Версия <strong>{selectedTrim.name}</strong> • Цвет кузова{' '}
            <strong>{paintName}</strong>
          </p>
        </div>

        <div className="tab-pills" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tech'}
            className={`tab-pill ${activeTab === 'tech' ? 'active' : ''}`}
            onClick={() => setActiveTab('tech')}
          >
            Технические данные
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'features'}
            className={`tab-pill ${activeTab === 'features' ? 'active' : ''}`}
            onClick={() => setActiveTab('features')}
          >
            Оснащение и сервис
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'model3d'}
            className={`tab-pill ${activeTab === 'model3d' ? 'active' : ''}`}
            onClick={() => setActiveTab('model3d')}
          >
            3D-визуализация
          </button>
        </div>
      </div>

      {activeTab === 'tech' && (
        <div className="specs-grid">
          <div className="spec-card">
            <span className="spec-icon">
              <Zap size={18} />
            </span>
            <div>
              <div className="spec-title">Двигатель и отдача</div>
              <div className="spec-value">{powerHp} л.с.</div>
              <div className="spec-note">{carModel.engine}</div>
            </div>
          </div>

          <div className="spec-card">
            <span className="spec-icon">
              <Gauge size={18} />
            </span>
            <div>
              <div className="spec-title">Разгон и скорость</div>
              <div className="spec-value">
                {accelSec} с до 100 км/ч
              </div>
              <div className="spec-note">Макс. скорость {topSpeedKmh} км/ч</div>
            </div>
          </div>

          <div className="spec-card">
            <span className="spec-icon">
              <Settings2 size={18} />
            </span>
            <div>
              <div className="spec-title">Трансмиссия и привод</div>
              <div className="spec-value">{carModel.drive}</div>
              <div className="spec-note">{carModel.transmission}</div>
            </div>
          </div>

          <div className="spec-card">
            <span className="spec-icon">
              <Fuel size={18} />
            </span>
            <div>
              <div className="spec-title">Расход топлива</div>
              <div className="spec-value">{carModel.consumption}</div>
              <div className="spec-note">Смешанный цикл WLTP • Евро-6</div>
            </div>
          </div>

          <div className="spec-card">
            <span className="spec-icon">
              <Box size={18} />
            </span>
            <div>
              <div className="spec-title">Габариты (Д×Ш×В)</div>
              <div className="spec-value">{carModel.dimensions}</div>
              <div className="spec-note">Кузов купе • идеальная развесовка 50:50</div>
            </div>
          </div>

          <div className="spec-card">
            <span className="spec-icon">
              <Shield size={18} />
            </span>
            <div>
              <div className="spec-title">Тормоза и защита</div>
              <div className="spec-value">M Compound / Carbon</div>
              <div className="spec-note">Динамический контроль курсовой устойчивости DSC</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'features' && (
        <div className="features-columns">
          <div className="feature-group">
            <h3>Пакет {selectedTrim.name}</h3>
            <ul>
              {selectedTrim.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="feature-group">
            <h3>Привилегии автосалона BAYERNWERK</h3>
            <ul>
              <li>Расчёт и оформление сделки в сомах (KGS) без скрытых комиссий</li>
              <li>Трейд-ин вашего автомобиля с мгновенной оценкой в день обращения</li>
              <li>Индивидуальный тест-драйв на подготовленном треке или в городе</li>
              <li>Доставка закрытым автовозом по Кыргызстану и странам СНГ</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'model3d' && (
        <div className="features-columns">
          <div className="feature-group">
            <h3>Архитектура Three.js</h3>
            <ul>
              <li>Загрузка моделей из <code>public/models/</code> через <code>MTLLoader</code> + <code>OBJLoader</code></li>
              <li>Активная модель: <code>{carModel.modelBasePath}{carModel.objFile}</code></li>
              <li>Освещение: <code>AmbientLight</code>, <code>HemisphereLight</code> и 3 <code>DirectionalLight</code> с мягкими тенями</li>
              <li>Управление: <code>PerspectiveCamera</code> + <code>OrbitControls</code> с плавным демпфированием</li>
            </ul>
          </div>
          <div className="feature-group">
            <h3>Интерактивные возможности</h3>
            <ul>
              <li>Переключение между 3 различными 3D-моделями BMW в реальном времени</li>
              <li>Мгновенная смена цвета кузова и тормозных суппортов</li>
              <li>Светлый студийный зал в стиле Porsche Experience и ночной режим</li>
              <li>Быстрые пресеты ракурсов и управление оптикой автомобиля</li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};
